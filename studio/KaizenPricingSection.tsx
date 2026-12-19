import base from "./KaizenSections.module.css";
import ui from "./Studio.module.css";
import { useState } from "react";
import { ArrowUpRight, Check, Monitor, Layers, Cpu } from "lucide-react";

const WEBSITE_TIERS = {
  portfolio: {
    label: "Portfolio",
    timeline: "2–3 days",
    desc: "A clean personal, creator, or studio portfolio built to showcase work and win clients.",
    features: [
      "Hero, about, selected projects & contact sections",
      "Case-study / project showcase layout",
      "Resume, social links & direct WhatsApp / email CTA",
      "Mobile-first responsive design & fast load speed",
      "Basic SEO & Open Graph sharing preview",
      "Hosting and SSL set up in your name",
    ],
  },
  landing: {
    label: "Landing",
    timeline: "3 days",
    desc: "A sharp single-page site built to turn visitors into enquiries.",
    features: [
      "Custom single-page layout tailored to your brand",
      "Call and WhatsApp buttons on every phone screen",
      "Enquiry form straight to your email and WhatsApp",
      "Mobile-first responsive design & fast load speed",
      "Basic SEO and Google Analytics setup",
      "Hosting and SSL set up in your name",
    ],
  },
  five: {
    label: "5 pages",
    timeline: "5 days",
    desc: "A complete website for a growing business.",
    features: [
      "Up to 5 pages, designed for your business",
      "Contact form straight to email & WhatsApp",
      "Call and WhatsApp buttons on every phone screen",
      "AI content assistance for your page text",
      "SEO, speed and Google Analytics setup",
      "Hosting and SSL set up in your name",
      "Domain setup included, subject to availability",
    ],
  },
  fifteen: {
    label: "15 pages",
    timeline: "10 days",
    desc: "Full multi-page site built for authority, search, and scale.",
    features: [
      "Up to 15 custom pages & reusable templates",
      "Advanced enquiry flows & WhatsApp routing",
      "Complete technical SEO & AI search setup",
      "Copywriting assistance across service pages",
      "Performance tuning & conversion tracking",
      "Hosting, SSL & automated backups in your name",
      "Domain setup & post-launch polish included",
    ],
  },
} as const;

type WebsiteTierKey = keyof typeof WEBSITE_TIERS;

const MANAGEMENT_FEATURES = [
  "Central customer, staff & records database",
  "Attendance, scheduling & booking workflows",
  "Automated invoicing, dues & payment tracking",
  "Multi-role access for owners, managers & staff",
  "Automated email & WhatsApp notifications",
  "Live operational & revenue reporting",
  "Optional hardware & device integrations",
  "Staff onboarding, hosting & daily backups",
];

const CUSTOM_FEATURES = [
  "Product architecture & UI/UX from scratch",
  "Multi-tenant SaaS or customer-facing portals",
  "Custom APIs, third-party & payment integrations",
  "AI workflows: chat, search & document automation",
  "Real-time data pipelines & cloud scaling",
  "Weekly live staging demos & QA reviews",
  "Full source code & technical documentation",
  "Dedicated launch support & iteration cycle",
];

const PRODUCTS = [
  { name: "Website", icon: Monitor, preview: "Free preview in 24 hours" },
  { name: "Management system", icon: Layers, preview: "Free preview in 48 hours" },
  { name: "Custom software & AI", icon: Cpu, preview: "Free scope preview" },
];

export function KaizenPricingSection({ onOpenScope }: { onOpenScope: (plan: string) => void }) {
  const [tier, setTier] = useState<WebsiteTierKey>("five");
  const [index, setIndex] = useState(0);
  const product = PRODUCTS[index];
  const plan = [
    WEBSITE_TIERS[tier],
    { timeline: "2–4 weeks", desc: "Manage bookings, payments and staff access from one dashboard.", features: MANAGEMENT_FEATURES },
    { timeline: "4–8 weeks", desc: "Build a SaaS product, connect existing tools or automate repetitive tasks.", features: CUSTOM_FEATURES },
  ][index];
  const selection = index === 0 ? product.name + " · " + WEBSITE_TIERS[tier].label : product.name;

  return (
    <section className={ui.plans} id="pricing" aria-label="Compare plans">
      <div>
        <div className={base.label}>Plans & pricing</div>
        <h1>What are we<br/>building<span>?</span></h1>
        <p className={ui.intro}>Start with a free preview. We’ll agree on the scope and give you a fixed quote before you pay anything.</p>
        <div className={ui.chooser}>
          {PRODUCTS.map(({ name, icon: Icon }, i) => (
            <button key={name} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
              <Icon size={21}/>{name}<ArrowUpRight size={18}/>
            </button>
          ))}
        </div>
      </div>
      <div className={ui.board}>
        <div className={ui.sheet}>
          <div className={ui.priceLine}><span>Fixed quote</span><span>{product.preview}</span></div>
          <h2>{product.name}</h2>
          {index === 0 && <div className={ui.tiers} role="group" aria-label="Website size">
            {(Object.keys(WEBSITE_TIERS) as WebsiteTierKey[]).map(key =>
              <button type="button" key={key} aria-pressed={tier === key} onClick={() => setTier(key)}>{WEBSITE_TIERS[key].label}</button>
            )}
          </div>}
          <div key={selection} className={ui.change} aria-live="polite">
            <p>{plan.desc}</p>
            <ul>{plan.features.map(feature => <li key={feature}><Check size={16}/>{feature}</li>)}</ul>
            <div className={ui.delivery}><span>{index ? "First version" : "Launch estimate"}</span><strong>{plan.timeline}</strong></div>
          </div>
          <button type="button" className={ui.action} onClick={() => onOpenScope(selection)}>Start a build <ArrowUpRight size={19}/></button>
        </div>
      </div>
    </section>
  );
}
