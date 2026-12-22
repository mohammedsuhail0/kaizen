import { useState } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { caseStudy, rijal, personalProjects, studies, offerings } from "../lib/work.js";
import { KaizenHeader } from "./KaizenHeader";
import { KaizenScopeModal } from "./KaizenArchitecture";

type Story = (typeof studies)[number] | (typeof offerings)[number];

export function Editorial({ story }: { story: Story }) {
  const [open, setOpen] = useState(false);
  const project = !("prompt" in story);
  const personal = personalProjects.find(item => item.path === story.path);
  const inHouse = story.path === rijal.path;
  const plan = personal || inHouse ? "Custom software & AI" : project ? "Management systems" : story.title;
  return (
    <div className="text-[#131418]">
      <KaizenHeader onOpenScope={() => setOpen(true)} />
      <main className="mx-auto max-w-[1240px] px-5 pt-32 sm:px-10 lg:pt-40">
        <article>
          <header className="grid items-end gap-6 pb-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div>
              <a href={project ? "/#work" : "/#services"} className="inline-flex items-center gap-3 text-sm font-bold text-[#0142b7]">
                <span aria-hidden className="h-4 w-1.5 -skew-x-[25deg] bg-current shadow-[9px_0_currentColor,18px_0_currentColor] mr-5" />
                {personal ? "Personal project" : project ? "Case study" : "Services"} / Hyderabad
              </a>
              <h1 className="mt-5 text-[clamp(2.25rem,6vw,5.5rem)] leading-[1.06] font-bold tracking-[-.055em]">
                {story.title}<span className="text-[#0142b7]">.</span>
              </h1>
            </div>
            <div>
              <p className="text-lg leading-relaxed text-[#454d5e]">{story.intro}</p>
              <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-semibold">
                <button onClick={() => setOpen(true)} className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#0142b7] px-5 py-3 text-white hover:bg-[#00328c]">Start a project <ArrowUpRight size={17}/></button>
                {personal ? <a href={personal.url}>Open {story.title} ↗</a> : inHouse ? <a href={rijal.url}>Open Rijal al-Fajr ↗</a> : project ? <a href="https://rawrgym.in/">Visit RAWR Gym ↗</a> : <a href="/pricing">Plans & pricing →</a>}
              </div>
            </div>
          </header>
          {personal ? <figure>
            <img className="mx-auto w-full max-w-4xl rounded-2xl" src={personal.image} alt={story.title + " sign-in page"} />
            <figcaption className="mt-3 text-center text-sm text-[#515762]">{story.title} · Personal project · Public interface</figcaption>
          </figure> : inHouse ? <figure>
            <img className="mx-auto w-full max-w-3xl rounded-2xl" src={rijal.image} alt="Rijal al-Fajr community prayer tracker website" />
            <figcaption className="mt-3 text-center text-sm text-[#515762]">A free community project by KAIZEN Labs · rijalalfajr.in</figcaption>
          </figure> : project && <figure>
            <img className="w-full rounded-2xl object-cover aspect-[4/3] sm:aspect-[2.5/1]" src="/showcase/images/rawr-floor.webp" alt="The training floor at RAWR Gym in Jahanuma" />
            <figcaption className="mt-3 text-sm text-[#515762]">RAWR Gym · Jahanuma, Hyderabad</figcaption>
          </figure>}
          <div className="grid items-start gap-10 pb-16 pt-8 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:pt-16">
            <aside className="rounded-2xl bg-[#0142b7] p-6 text-white sm:p-9 lg:sticky lg:top-28">
              {("prompt" in story) ? <>
                <h2 className="text-sm font-semibold">Your first brief</h2>
                <p className="mt-8 text-2xl font-semibold tracking-tight sm:text-3xl">{story.prompt}</p>
                <p className="mt-8 leading-7 text-blue-100">Start with one example. We’ll use it to plan a free preview and quote the features you choose.</p>
                <a className="mt-6 inline-flex items-center gap-2 font-semibold" href="/contact">Contact KAIZEN <ArrowRight size={17}/></a>
              </> : personal ? <>
                <h2 className="text-xl font-semibold">{personal.highlight}</h2>
                <p className="mt-4 leading-7">{personal.detail}</p>
                <a href={personal.url} className="mt-6 inline-flex items-center gap-2 font-semibold">Open {story.title} <ArrowUpRight size={17}/></a>
              </> : inHouse ? <>
                <h2 className="text-xl font-semibold">Explore a demo household</h2>
                <p className="mt-4 leading-7">Choose “Explore Demo Household” on the welcome screen. Open Today to see the daily prayer tracker, or Communities to explore group activity.</p>
                <a href={rijal.url} className="mt-6 inline-flex items-center gap-2 font-semibold">Open the app <ArrowUpRight size={17}/></a>
              </> : <>
                <h2 className="text-xl font-semibold">How daily collections work</h2>
                <p className="mt-3 text-sm leading-6 text-blue-100">Example only. A member pays a ₹2,000 invoice in two instalments.</p>
                {[["Monday · first payment","₹1,200"],["Friday · balance paid","₹800"],["Still due","₹0"]].map(([label,value]) =>
                  <div key={label} className="mt-5 flex justify-between gap-2 border-t border-white/30 pt-4 text-sm"><span>{label}</span><strong>{value}</strong></div>)}
                <p className="mt-6 leading-7">Friday’s report counts ₹800. The invoice shows the full ₹2,000 paid.</p>
              </>}
            </aside>
            <div>{story.sections.map(([heading, text], i) => (
              <section key={heading} className="border-t border-[#dce2ec] py-7">
                <h2 className="flex items-baseline gap-4 text-2xl font-bold tracking-tight sm:text-3xl"><span className="text-sm text-[#0142b7]">0{i+1}</span>{heading}</h2>
                <p className="mt-4 leading-7 text-[#515762] sm:text-lg">{text}</p>
              </section>
            ))}</div>
          </div>
        </article>
        <nav aria-label="Explore KAIZEN" className="border-t border-[#dce2ec] py-12">
          <h2 className="mb-6 text-3xl font-bold tracking-tight">Explore KAIZEN</h2>
          <div className="grid gap-x-12 sm:grid-cols-2">{[...studies, ...offerings].filter(item => item.path !== story.path).map(item =>
            <a key={item.path} href={item.path} className="flex items-center justify-between border-b border-[#dce2ec] py-4 font-semibold hover:text-[#0142b7]">
              {item === caseStudy || item === rijal ? item.title + " case study" : item.title}<ArrowUpRight size={18}/>
            </a>)}</div>
        </nav>
      </main>
      <footer className="flex flex-wrap justify-center gap-6 bg-[#f6f8fc] px-5 py-9 text-sm font-semibold">
        <a href="/">KAIZEN Labs</a><a href="/about">About</a><a href="/pricing">Pricing</a><a href="/contact">Contact</a><a href="/terms">Terms</a>
      </footer>
      <KaizenScopeModal plan={plan} open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
