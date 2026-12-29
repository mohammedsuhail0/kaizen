import { ContactLinks } from "./PhoneLink";
import { useState } from "react";
import { KaizenHeader } from "./KaizenHeader";
import { KaizenPricingSection } from "./KaizenPricingSection";
import { WhatsAppButton } from "./WhatsAppButton";
import { KaizenScopeModal } from "./KaizenArchitecture";

export function KaizenPricingPage() {
  const [plan, setPlan] = useState<string | null>(null);
  return (
    <div className="min-h-screen bg-white text-[#131418]">
      <KaizenHeader isPricing onOpenScope={() => setPlan("")} />
      <main>
        <KaizenPricingSection onOpenScope={setPlan} />
        <p className="mx-auto max-w-3xl px-6 pb-14 text-center text-sm leading-6 text-[#515762]">
          ₹0 deposit before approval. You own the source code, domain and data after handover.
        </p>
      </main>
      <footer className="border-t border-[#E1E5EB] bg-white pb-16">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
          <img
            src="/brand/kaizen-logo-primary.webp"
            alt="KAIZEN LABS"
            width={112}
            height={34}
            loading="lazy"
            decoding="async"
            className="h-7 w-auto self-start object-contain"
          />
          <div className="flex flex-wrap items-center gap-6 text-[14px] text-[#727374]">
            <a href="/" className="hover:text-[#131418]">
              Home
            </a>
            <a href="/#work" className="hover:text-[#131418]">
              Work
            </a>
            <a href="/pricing" className="font-medium text-[#0142B7]">
              Pricing
            </a>
            <a href="/about" className="hover:text-[#131418]">
              About
            </a>
            <ContactLinks />
          </div>
        </div>
      </footer>

      <WhatsAppButton />
      <KaizenScopeModal key={plan} open={plan !== null} plan={plan || undefined} onClose={() => setPlan(null)} />
    </div>
  );
}
