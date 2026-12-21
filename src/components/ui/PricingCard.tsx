import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { ShinyText } from "@/components/reactbits/ShinyText";
import { BorderBeam } from "@/components/reactbits/BorderBeam";
import { PRICING_PACKAGES } from "@/lib/constants";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

type PackageName = keyof typeof PRICING_PACKAGES;

interface PricingCardProps {
  name: PackageName;
  target: string;
  features: string[];
  isPopular?: boolean;
}

export function PricingCard({ name, target, features, isPopular }: PricingCardProps) {
  const selectedPackage = PRICING_PACKAGES[name];
  return (
    <div
      className={cn(
        "relative bg-white border rounded-2xl p-8 flex flex-col h-full transition-all duration-300",
        isPopular
          ? "border-brand shadow-xl md:-translate-y-4 ring-1 ring-brand/10"
          : "border-border hover:shadow-md hover:-translate-y-1"
      )}
    >
      {isPopular && (
        <>
          <BorderBeam size={220} duration={8} colorFrom="#111827" borderWidth={2} />
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md z-40">
            <span className="text-amber-400">★</span>
            <ShinyText speed={2.5} className="font-bold text-white">
              Most Popular
            </ShinyText>
          </div>
        </>
      )}
      
      <div className="mb-6">
        <p className="font-display font-bold text-2xl text-foreground mb-2">{selectedPackage.name}</p>
        <p className="text-subtle-foreground text-sm">{target}</p>
      </div>
      
      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          <span className="font-mono text-3xl font-bold text-foreground">{selectedPackage.displayPrice}</span>
          <span className="text-muted-foreground text-sm">/ month</span>
        </div>
      </div>
      
      <WhatsAppButton
        text={`Discuss ${name}`}
        packageName={name}
        eventType="pricing"
        buttonLocation="pricing_card"
        className={cn(
          "relative z-10 mb-8 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg py-3 text-center font-bold transition-colors",
          isPopular
            ? "bg-brand text-white shadow-md hover:bg-brand-dark hover:shadow-lg"
            : "border border-border bg-surface text-foreground hover:bg-border/50"
        )}
      />
      
      <div className="flex-grow">
        <ul className="space-y-4">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start text-sm text-muted-foreground">
              <Check size={18} className="text-brand shrink-0 mr-3 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
