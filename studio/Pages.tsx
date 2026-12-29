import { ContactLinks, PhoneLink } from "./PhoneLink";
import { caseStudy, rijal, studies, offerings } from "../lib/work.js";
import { Editorial } from "./Editorial";
import { KaizenHomeRedesign } from "./KaizenHomeRedesign";
import { KaizenPricingPage } from "./KaizenPricingPage";
import { clutch, instagram, whatsapp } from "../lib/agency.js";

const details = {
  about: {
    title: "About KAIZEN Labs",
    sections: [
      ["Design and development in Hyderabad", "Founded in 2025, KAIZEN Labs is a five-person studio. We build websites, online stores and the software that teams use behind the scenes. We start by looking at one task your team does every day, then build a preview you can try."],
      ["From a gym floor to the front desk", "For RAWR Gym, we connected the public website with tools for memberships, attendance and payments. Staff can track renewals and daily collections in one place."],
    ],
  },
  contact: {
    title: "Contact KAIZEN Labs",
    sections: [
      ["Tell us what you need", "Share what your business does, who will use the website or software and one task you want to make easier. A short message is enough for us to get started."],
      ["Prefer a project brief?", "Choose a plan on the pricing page to open the brief form. Please leave out passwords, payment details and private customer records."],
    ],
  },
  terms: {
    title: "Project terms",
    sections: [
      ["Preview and quote", "We start with a free preview. We agree on the scope and provide a fixed quote before you pay a deposit."],
      ["Timelines", "The timeframes on the site are estimates. Confirm the features and delivery schedule for your specific project with the team."],
      ["Handover", "After handover, you own the source code, domain and data. We set up hosting and domain access in your name."],
    ],
  },
};

export function Page({ path }: { path: string }) {
  if (path === "/pricing") return <KaizenPricingPage />;
  const story = [...studies, ...offerings].find(item => item.path === path);
  if (story) return <Editorial story={story} />;
  const key = path.slice(1);
  if (!Object.hasOwn(details, key)) return <KaizenHomeRedesign />;
  const { title, sections } = details[key as keyof typeof details];
  return (
    <div className="mx-auto max-w-4xl px-6 py-10 text-[#131418]">
      <a href="/"><img src="/brand/kaizen-logo-primary.webp" alt="KAIZEN Labs home" width="144" /></a>
      <main className="my-16">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
        {sections.map(([heading, text]) => (
          <section key={heading} className="mt-10 max-w-2xl">
            <h2 className="mb-3 text-xl font-semibold">{heading}</h2>
            <p className="leading-7 text-[#515762]">{text}</p>
          </section>
        ))}
        <div className="mt-10 flex flex-wrap items-center gap-5">
          <a className="rounded-full bg-[#0142B7] px-6 py-3 font-semibold text-white" href={whatsapp}>WhatsApp KAIZEN</a>
          {key === "contact" ? <ContactLinks /> : <PhoneLink />}
          <a href={instagram}>Instagram</a>
          <a href={clutch}>Clutch</a>
        </div>
        {key === "about" && <a className="mt-6 block font-semibold text-[#0142b7]" href={caseStudy.path}>Read the RAWR Gym case study →</a>}
        {key === "about" && <a className="mt-4 block font-semibold text-[#0142b7]" href={rijal.path}>Explore Rijal al-Fajr, our prayer tracker →</a>}
      </main>
      <nav className="flex flex-wrap gap-6 border-t border-gray-200 pt-6 text-[#0142B7]">
        <a href="/">Home</a><a href="/#work">Work</a><a href="/pricing">Pricing</a>
        <a href="/about">About</a><a href="/contact">Contact</a><a href="/terms">Terms</a>
      </nav>
    </div>
  );
}
