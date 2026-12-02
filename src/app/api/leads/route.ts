import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const MAX_BODY_BYTES = 8192;
const MAX_STORED_LEADS = 1000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_RATE_BUCKET_KEYS = 2000;

const rateBuckets = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  if (rateBuckets.size > MAX_RATE_BUCKET_KEYS) {
    for (const [key, timestamps] of rateBuckets.entries()) {
      const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (recent.length === 0) rateBuckets.delete(key);
      else rateBuckets.set(key, recent);
    }
  }

  const timestamps = (rateBuckets.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\x00-\x1F\x7F]/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLen);
}

function sanitizePagePath(value: unknown): string {
  const cleaned = sanitizeText(value, 120);
  if (!cleaned.startsWith("/") || cleaned.startsWith("//")) {
    return "/";
  }
  return cleaned;
}

export async function POST(request: Request) {
  const noStoreHeaders = { "Cache-Control": "no-store, max-age=0" };

  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return NextResponse.json(
        { error: "Unsupported content type" },
        { status: 415, headers: noStoreHeaders }
      );
    }

    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp, Date.now())) {
      return NextResponse.json(
        { error: "Too many submissions. Please try again in a few minutes." },
        { status: 429, headers: noStoreHeaders }
      );
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request payload too large" },
        { status: 413, headers: noStoreHeaders }
      );
    }

    let payload: Record<string, unknown>;
    try {
      const parsed = JSON.parse(rawBody);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return NextResponse.json(
          { error: "Invalid request payload" },
          { status: 400, headers: noStoreHeaders }
        );
      }
      payload = parsed as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        { error: "Malformed JSON payload" },
        { status: 400, headers: noStoreHeaders }
      );
    }

    // Honeypot check: silently discard automated bot submissions
    if (typeof payload._gotcha === "string" && payload._gotcha.trim().length > 0) {
      return NextResponse.json(
        { success: true, message: "Lead saved successfully" },
        { headers: noStoreHeaders }
      );
    }

    const cleanName = sanitizeText(payload.name, 80);
    const rawWhatsapp = sanitizeText(payload.whatsapp, 24);
    const digitsOnly = rawWhatsapp.replace(/\D/g, "");
    const cleanBusinessType = sanitizeText(payload.businessType, 80);
    const cleanMainGoal = sanitizeText(payload.mainGoal, 120);
    const cleanMonthlyBudget = sanitizeText(payload.monthlyBudget, 60) || "unspecified";
    const cleanPagePath = sanitizePagePath(payload.pagePath);

    if (
      cleanName.length < 2 ||
      digitsOnly.length < 10 ||
      digitsOnly.length > 15 ||
      cleanBusinessType.length < 2 ||
      cleanMainGoal.length < 2
    ) {
      return NextResponse.json(
        { error: "Please provide valid Name, 10-digit WhatsApp number, Business Type, and Main Goal." },
        { status: 400, headers: noStoreHeaders }
      );
    }

    const lead = {
      name: cleanName,
      whatsapp: digitsOnly,
      businessType: cleanBusinessType,
      mainGoal: cleanMainGoal,
      monthlyBudget: cleanMonthlyBudget,
      pagePath: cleanPagePath,
      timestamp: new Date().toISOString(),
    };

    const dataDir = path.join(process.cwd(), "data");
    const filepath = path.join(dataDir, "leads.json");
    let leads: Array<typeof lead> = [];

    try {
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true, mode: 0o700 });
      }

      if (fs.existsSync(filepath)) {
        const fileData = fs.readFileSync(filepath, "utf8");
        const parsed = JSON.parse(fileData);
        if (Array.isArray(parsed)) {
          leads = parsed.slice(-(MAX_STORED_LEADS - 1));
        }
      }
    } catch {
      leads = [];
    }

    leads.push(lead);

    try {
      fs.writeFileSync(filepath, JSON.stringify(leads, null, 2), {
        encoding: "utf8",
        mode: 0o600,
      });
    } catch {
      // Fallback for read-only serverless runtimes without leaking raw system details
      console.log("LEAD_CAPTURE_FALLBACK:", JSON.stringify(lead));
    }

    return NextResponse.json(
      { success: true, message: "Lead saved successfully" },
      { headers: noStoreHeaders }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to save lead information" },
      { status: 500, headers: noStoreHeaders }
    );
  }
}
