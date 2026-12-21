import assert from "node:assert/strict";
import test from "node:test";
import { calculateTool } from "./calculations.mjs";

test("ROAS and contribution handle zero spend and zero revenue", () => {
  const zeroSpend = calculateTool("roas-calculator", { adSpend: 0, revenue: 100, productCost: 40, otherExpenses: 10 });
  assert.equal(zeroSpend.metrics[0].value, "Not available (no ad spend)");
  const zeroRevenue = calculateTool("roas-calculator", { adSpend: 0, revenue: 0, productCost: 0, otherExpenses: 0 });
  assert.equal(zeroRevenue.metrics[2].value, "Not available (no costs)");
  assert.equal(zeroRevenue.metrics[4].value, "Not available (no revenue)");
});

test("ROAS scenario matches transparent calculations", () => {
  const result = calculateTool("roas-calculator", { adSpend: 20000, revenue: 80000, productCost: 35000, otherExpenses: 10000 });
  assert.equal(result.metrics[0].value, "4.00×");
  assert.equal(result.metrics[1].value, "₹15,000");
  assert.equal(result.metrics[2].value, "23.1%");
  assert.equal(result.metrics[3].value, "2.29×");
});

test("lead target rounds required customer funnel upward and guards zero conversion", () => {
  const result = calculateTool("lead-generation-calculator", { revenueTarget: 200000, customerValue: 10000, leadConversion: 10, websiteConversion: 2, costPerLead: 500 });
  assert.equal(result.metrics[0].value, "20");
  assert.equal(result.metrics[1].value, "200");
  assert.equal(result.metrics[3].value, "10,000");
  const invalid = calculateTool("lead-generation-calculator", { revenueTarget: 200000, customerValue: 0, leadConversion: 0, websiteConversion: 0, costPerLead: 0 });
  assert.match(invalid.metrics[0].value, /Not available/);
});

test("marketing budget uses customer acquisition cost and declared channel assumptions", () => {
  const result = calculateTool("digital-marketing-budget-calculator", { monthlyRevenue: 300000, targetCustomers: 20, averageOrderValue: 5000, desiredSales: 100000, leadConversion: 5, websiteConversion: 2, acquisitionCost: 2500 });
  assert.equal(result.metrics[0].value, "₹50,000");
  assert.equal(result.metrics[2].value, "400");
  assert.equal(result.metrics[3].value, "20,000");
  assert.equal(result.breakdown[0][1], 25000);
  const zeroRate = calculateTool("digital-marketing-budget-calculator", { targetCustomers: 20, averageOrderValue: 5000, desiredSales: 100000, leadConversion: 0, websiteConversion: 0, acquisitionCost: 2500 });
  assert.match(zeroRate.metrics[2].value, /Not available/);
});

test("e-commerce model applies return loss, monthly order volume, and zero-safe results", () => {
  const result = calculateTool("ecommerce-profit-calculator", { sellingPrice: 1500, productCost: 500, packaging: 40, shipping: 80, gatewayFee: 30, advertising: 150, returnRate: 10, cod: 25, commission: 0, otherExpenses: 0, monthlyOrders: 100 });
  assert.equal(result.metrics[0].value, "₹461");
  assert.equal(result.metrics[1].value, "34.1%");
  assert.equal(result.metrics[3].value, "₹610");
  assert.equal(result.metrics[4].value, "₹46,050");
  const allReturns = calculateTool("ecommerce-profit-calculator", { sellingPrice: 1500, productCost: 500, packaging: 40, shipping: 80, gatewayFee: 30, advertising: 150, returnRate: 100, cod: 25, commission: 0, otherExpenses: 0, monthlyOrders: 100 });
  assert.match(allReturns.metrics[0].value, /-/);
  assert.match(allReturns.metrics[2].value, /Not available/);
});

test("engagement uses manually entered counts and guards zero denominators", () => {
  const result = calculateTool("instagram-engagement-calculator", { followers: 2000, likes: 80, comments: 10, shares: 5, saves: 5, reach: 1000 });
  assert.equal(result.metrics[0].value, "100");
  assert.equal(result.metrics[1].value, "5.00%");
  assert.equal(result.metrics[2].value, "10.00%");
  assert.match(calculateTool("instagram-engagement-calculator", { followers: 0, reach: 0 }).metrics[1].value, /Not available/);
  assert.match(calculateTool("instagram-engagement-calculator", { followers: 2000, likes: 100, reach: 0 }).metrics[2].value, /Not available/);
});

test("audit score is checklist-based and bounded", () => {
  const result = calculateTool("website-seo-checker", { check1: true, check2: true, check3: false, check4: false });
  assert.equal(result.metrics[0].value, "50 / 100");
  assert.equal(result.actionKeys.length, 2);
});

test("website calculator includes the published anchor and shows indicative range", () => {
  const result = calculateTool("website-cost-calculator", { pages: 5, websiteType: "Business website", businessCategory: "Retail", languages: 1, timeline: "Flexible" });
  assert.match(result.metrics[0].value, /₹8,000/);
  assert.match(result.metrics[0].value, /₹11,000/);
  assert.equal(result.breakdown[0][0], "Published standalone website anchor");
  assert.equal(result.breakdown[0][1], 9999);
  const expanded = calculateTool("website-cost-calculator", { pages: 8, websiteType: "Business website", businessCategory: "Retail", languages: 1, timeline: "Flexible" });
  assert.equal(expanded.breakdown[1][0], "Pages beyond the standard five-page scope");
  assert.equal(expanded.breakdown[1][1], 4500);
});

test("negative and non-finite inputs are treated as zero", () => {
  const result = calculateTool("roas-calculator", { adSpend: -100, revenue: Number.NaN, productCost: Infinity, otherExpenses: -1 });
  assert.equal(result.metrics[0].value, "Not available (no ad spend)");
  assert.equal(result.metrics[1].value, "₹0");
});
