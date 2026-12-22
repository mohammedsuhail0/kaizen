import { caseStudy, rijal, personalProjects, offerings } from "../lib/work.js";
import { FAQS } from "../lib/faq.js";
import ui from "./Studio.module.css";
import styles from "./KaizenSections.module.css";
import { useState, useEffect, useRef } from "react";
import {
  ArrowDown, ArrowUpRight,
  Check,
  ChevronDown, Plus,
  Cpu,
  Layers,
  Monitor,
  Palette,
  Play, Pause, ArrowLeft, ArrowRight,
  X,
} from "lucide-react";
import { KaizenReveal } from "./KaizenReveal";

type ProjectCategory = "all" | "systems" | "web" | "ai";

interface ShowcaseProject {
  id: string;
  num: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  summary: string;
  image: string;
  clip: string;
  deliverables: string[];
  featured?: boolean;
}

const PROJECTS: ShowcaseProject[] = [
  {
    id: "rawrgym",
    num: "01",
    title: "RAWR. GYM",
    category: "systems",
    categoryLabel: "Management System",
    summary:
      "End-to-end club platform combining a high-contrast public website, member ledger, biometric access sync, GST invoicing, and staff-sent WhatsApp renewal reminders.",
    image: "/showcase/images/rawrgym.webp",
    clip: "/showcase/clips/rawrgym.mp4",
    deliverables: ["Management OS", "Biometric sync", "GST & WhatsApp"],
    featured: true,
  },
  {
    id: "c3",
    num: "02",
    title: "C3 Club",
    category: "web",
    categoryLabel: "Website & Platform",
    summary:
      "Modern community & club digital presence designed around bold typography, fast mobile navigation, and seamless member onboarding.",
    image: "/showcase/images/c3.webp",
    clip: "/showcase/clips/c3.mp4",
    deliverables: ["Brand UI", "Responsive web", "Onboarding flow"],
    featured: true,
  },
  {
    id: "shieldsense",
    num: "03",
    title: "ShieldSense",
    category: "ai",
    categoryLabel: "AI & Security",
    summary:
      "Intelligent security monitoring interface built for real-time threat visibility, clear alert triage, and fast operational decisions.",
    image: "/showcase/images/shieldsense.webp",
    clip: "/showcase/clips/shieldsense.mp4",
    deliverables: ["AI agent UI", "Live alerts", "Analytics dashboard"],
    featured: true,
  },
  {
    id: "portfolio",
    num: "04",
    title: "Personal Portfolio",
    category: "web",
    categoryLabel: "Portfolio",
    summary:
      "Minimal, editorial developer portfolio engineered for instant load speed, interactive case-study presentation, and direct client enquiries.",
    image: "/showcase/images/portfolio.webp",
    clip: "/showcase/clips/portfolio.mp4",
    deliverables: ["Custom layout", "Case studies", "Fast SEO"],
    featured: true,
  },
  {
    id: "nextpatient",
    num: "05",
    title: "NextPatient",
    category: "systems",
    categoryLabel: "Management System",
    summary:
      "Healthcare scheduling and patient record workflow designed to keep front-desk queues calm and organized.",
    image: "/showcase/images/nextpatient.webp",
    clip: "/showcase/clips/nextpatient.mp4",
    deliverables: ["Patient records", "Queue flow", "Scheduling"],
  },
  {
    id: "novaclass",
    num: "06",
    title: "NovaClass",
    category: "systems",
    categoryLabel: "Personal project · Attendance",
    summary:
      "Smart attendance and classroom operations tool built for rapid daily tracking and clean reporting.",
    image: "/showcase/images/novaclass.webp",
    clip: "/showcase/clips/novaclass.mp4",
    deliverables: ["Attendance", "Admin panel", "Reports"],
  },
  {
    id: "brosync",
    num: "07",
    title: "BroSync",
    category: "web",
    categoryLabel: "Personal project · Watch parties",
    summary:
      "Collaborative web platform built around real-time sync, clean navigation, and responsive multi-device performance.",
    image: "/showcase/images/brosync.webp",
    clip: "/showcase/clips/brosync.mp4",
    deliverables: ["Web app", "Realtime UX", "Design system"],
  },
  {
    id: "rijal",
    num: "08",
    title: rijal.title,
    category: "web",
    categoryLabel: "Prayer tracker",
    summary: rijal.description,
    image: "/showcase/images/rijal.webp",
    clip: "/showcase/clips/rijal.mp4",
    deliverables: ["Prayer times", "Household profiles", "Group goals"],
  },
];

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All work (8)" },
  { id: "systems", label: "Management systems" },
  { id: "web", label: "Websites & portfolios" },
  { id: "ai", label: "AI & security" },
];

const BLUEPRINT_STEPS = [
  {
    id: "workflow",
    num: "01",
    label: "Your workflow",
    title: "Start with how the business actually runs.",
    desc: "We map every real desk task—enquiries, records, payments, approvals, and bottlenecks—before drawing a single screen.",
    points: [
      "Audit existing spreadsheets & manual handoffs",
      "Identify high-friction daily tasks first",
      "Align on owner, manager & staff roles",
    ],
  },
  {
    id: "map",
    num: "02",
    label: "Interface design",
    title: "Decide what belongs on screen.",
    desc: "We use your brand colours and type to make frequent tasks easy to spot. Then we connect each screen to the records your team needs.",
    points: [
      "Strict brand-matched palette & typography",
      "Normalized database schema & API contracts",
      "Remove unused fields and duplicate forms",
    ],
  },
  {
    id: "preview",
    num: "03",
    label: "First-screen plan",
    title: "See the real interface before committing.",
    desc: "Within 24–48 hours, you review a custom homepage or core workflow screen built specifically around your business.",
    points: [
      "Review the layout and try the navigation",
      "Zero upfront deposit to inspect the preview",
      "Adjust direction before full engineering begins",
    ],
  },
  {
    id: "live",
    num: "04",
    label: "Shipped live",
    title: "Launch and train your team.",
    desc: "We ship production code in weekly demos, connect your domain/hosting/backups, and hand over full documentation.",
    points: [
      "Live staging links throughout the build",
      "Staff onboarding & quick-reference playbooks",
      "100% code & infrastructure ownership",
    ],
  },
];

const SERVICE_PILLARS = [
  {
    icon: Monitor,
    title: "Websites & portfolios",
    desc: "Business sites, personal portfolios, landing pages, and stores engineered for speed.",
    tags: ["Portfolios", "Landing pages", "5–15 pages"],
  },
  {
    icon: Layers,
    title: "Management systems",
    desc: "Internal operations platforms for records, billing, scheduling, roles, and reporting.",
    tags: ["Records DB", "Invoicing", "Dashboards"],
  },
  {
    icon: Cpu,
    title: "Custom software & AI",
    desc: "Bespoke SaaS products, APIs, client portals, and practical AI workflow automation.",
    tags: ["SaaS & portals", "API bridges", "AI workflows"],
  },
  {
    icon: Palette,
    title: "Brand & UI systems",
    desc: "Cohesive design tokens, component libraries, and identity-accurate interfaces.",
    tags: ["Design systems", "UI/UX", "Guidelines"],
  },
];

const INCLUDED = [
  "Mobile-first responsive layouts",
  "Fast load speed & Core Web Vitals",
  "Clean database & API architecture",
  "Role-based security & SSL setup",
  "Automated daily cloud backups",
  "SEO & analytics foundations",
  "Weekly live staging demos",
  "100% code & domain ownership",
];

function ProjectStrip({ projects, open, blocked }: {
  projects: ShowcaseProject[];
  open: (p: ShowcaseProject) => void;
  blocked: boolean;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(true);
  const [manualScroll, setManualScroll] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const rolling = projects.length === PROJECTS.length;

  useEffect(() => {
    const el = rail.current!;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!rolling || manualScroll || paused || hover || blocked || !visible) return;
    const el = rail.current!;
    let frame = 0, last = performance.now(), position = el.scrollLeft;
    const track = el.firstElementChild!;
    let width = track.getBoundingClientRect().width;
    const resize = new ResizeObserver(() => { width = track.getBoundingClientRect().width; });
    resize.observe(track);
    function move(now: number) {
      position = (position + Math.min(50, now - last) * 0.055) % width;
      el.scrollLeft = position;
      last = now;
      frame = requestAnimationFrame(move);
    }
    frame = requestAnimationFrame(move);
    return () => { resize.disconnect(); cancelAnimationFrame(frame); };
  }, [rolling, manualScroll, paused, hover, blocked, visible]);

  useEffect(() => {
    if (paused || blocked || !visible) return;
    const videos = rail.current!.querySelectorAll("video");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) {
          video.muted = true;
          void video.play().catch(() => {});
        } else video.pause();
      }
    });
    videos.forEach(video => observer.observe(video));
    return () => {
      observer.disconnect();
      videos.forEach(video => video.pause());
    };
  }, [paused, blocked, visible]);

  return <>
    <div className={styles.rail} style={rolling ? { paddingLeft: 0 } : undefined} ref={rail}
      onPointerEnter={e => { if (e.pointerType === "mouse") setHover(true); }}
      onPointerLeave={() => setHover(false)}
      onTouchStart={() => setManualScroll(true)}
      onWheel={e => { if (e.deltaX || e.shiftKey) setManualScroll(true); }}
      onFocus={e => { if (e.target.matches(":focus-visible")) setManualScroll(true); }}>
      {(rolling ? [0,1] : [0]).map(copy =>
        <div className={styles.track} key={copy} aria-hidden={!!copy}>
          {projects.map(p =>
            <button key={p.id} tabIndex={copy ? -1 : 0} className={styles.frame} onClick={() => open(p)} aria-label={"Watch " + p.title}>
              <span className={styles.screen}>
                <video src={p.clip.replace("/clips/", "/gallery/")} poster={visible ? p.image : undefined} muted loop playsInline preload="none" aria-hidden="true"/>
                <span><Play size={20} fill="currentColor"/></span>
              </span>
              <span className="mt-5 flex items-center justify-between gap-3 text-left">
                <span><strong className="block text-xl tracking-tight">{p.title}</strong>
                <span className="text-sm text-[#515762]">{p.categoryLabel}</span></span>
                <ArrowUpRight size={24}/>
              </span>
            </button>
          )}
        </div>
      )}
    </div>
    <div className={styles.controls}>
      <button onClick={() => { setPaused(!paused); setManualScroll(false); }} aria-label={paused ? "Play gallery" : "Pause gallery"}>
        {paused ? <Play size={17}/> : <Pause size={17}/>}
      </button>
      {projects.length > 1 && [-1,1].map(dir =>
        <button key={dir} aria-label={dir < 0 ? "Previous project" : "Next project"} onClick={() => {
          setManualScroll(true);
          const el = rail.current!;
          const stride = el.children[0].getBoundingClientRect().width / projects.length;
          const end = el.scrollWidth - el.clientWidth;
          const next = el.scrollLeft + dir * stride;
          el.scrollTo({left: next < -1 ? end : el.scrollLeft >= end - 1 && dir > 0 ? 0 : next,
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
        }}>{dir < 0 ? <ArrowLeft size={20}/> : <ArrowRight size={20}/>}</button>
      )}
    </div>
  </>;
}

function ServicePreview({ index }: { index: number }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const project = PROJECTS[[6, 4, 2][index]];
  const poster = project?.image ?? "/brand/kaizen-logo-primary.webp";
  const clip = project?.clip.replace("/clips/", "/gallery/") ?? "/showcase/videos/kaizen-labs-logo-reveal.mp4";

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !motion.matches && !started) {
        started = true;
        void el.play().catch(() => {});
      }
    }, { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div className={styles.sample}>
    {index < 0 ? <img src={poster} alt="Kaizen Labs"/> :
      <button className={styles.demo} aria-label={playing ? "Pause preview" : "Play preview"}
        onClick={() => {
          const el = video.current!;
          if (el.paused) void el.play().catch(() => {});
          else el.pause();
        }}>
        <video ref={video} src={clip} poster={poster} muted playsInline preload="none"
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}/>
        <span>{playing ? <Pause size={16}/> : <Play size={16}/>}</span>
      </button>}
  </div>;
}

export function KaizenHomeSections({
  onOpenScope,
}: {
  onOpenScope: () => void;
}) {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ShowcaseProject | null>(null);
  const [service, setService] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);


  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const preview = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = preview.current;
    if (!dialog || !selectedProject) return;
    dialog.showModal();
    return () => dialog.close();
  }, [selectedProject]);

  return (
    <main className="bg-white text-[#131418]">
      <section id="work" className={styles.work}>
        <div className={styles.wrap}>
          <div className={styles.label}>Project gallery</div>
          <h2 className={styles.display}>Selected work<span>.</span></h2>
          <div className={styles.filters}>
            {FILTER_TABS.map(t => <button key={t.id} aria-pressed={filter === t.id} onClick={() => setFilter(t.id)}>{t.label}</button>)}
          </div>
        </div>
        <ProjectStrip key={filter} projects={filtered} open={setSelectedProject} blocked={!!selectedProject}/>
      </section>

      <section aria-label="Featured project" className={styles.wrap}>
        <KaizenReveal className={styles.story}>
          <div>
            <div className={styles.label}>Featured project</div>
            <h2 className={styles.display}>From the homepage to the front desk<span>.</span></h2>
          </div>
          <div><p>We design the website customers see and the software staff use every day. At RAWR Gym, that means connecting the first enquiry with member check-ins, invoices and renewal reminders.</p>
            <a href={caseStudy.path} className="mt-4 inline-flex items-center gap-2 font-semibold text-[#0142b7] hover:underline">Read the RAWR Gym case study <ArrowUpRight size={18}/></a>
            <a href={rijal.path} className="mt-3 flex items-center gap-2 font-semibold text-[#0142b7] hover:underline">Explore our Rijal al-Fajr prayer tracker <ArrowUpRight size={18}/></a>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">Personal projects
              {personalProjects.map(item => <a key={item.path} href={item.path} className="font-semibold text-[#0142b7] hover:underline">{item.title} ↗</a>)}
            </div>
          </div>
        </KaizenReveal>
        <button className={styles.feature} onClick={() => setSelectedProject(PROJECTS[0])} aria-label="Watch RAWR Gym project">
          <img src="/showcase/images/rawr-floor.webp" loading="lazy" alt=""/>
          <span className={styles.featureTitle}>RAWR. GYM</span>
          <span className={styles.watch}><Play size={16} fill="currentColor"/>Watch project</span>
          <img src={PROJECTS[0].image} alt="" loading="lazy" className={styles.mockup}/>
        </button>
      </section>

      <section id="about" className={ui.about}>
        <KaizenReveal className={styles.wrap}>
          <div className={ui.duo}>
            <div>
              <div className={styles.label}>About Kaizen Labs</div>
              <h2>One team for<br/>design <span>&amp; code.</span></h2>
              <p>Kaizen Labs is a design and software studio. We build the websites your customers visit and the tools your team uses to run the business.</p>
              <p>Kaizen means continuous improvement. We start with a task your team does every day, build a working preview and refine it with you before launch.</p>
              <a href="#systems">See how we work <ArrowDown size={17}/></a>
            </div>
            <div className={ui.identity} aria-hidden="true">
              <img src="/brand/kaizen-mark.png" alt="" loading="lazy"/>
            </div>
          </div>
        </KaizenReveal>
      </section>

      <section id="systems" className={styles.process}>
        <div className={styles.wrap}>
          <div className={styles.sticky}>
            <div className={styles.label}>Our process</div>
            <h2 className={styles.display}>How we <br/>build<span>.</span></h2>
            <div className={styles.mark} aria-hidden><i/><i/><i/></div>
          </div>
          <div>
            {BLUEPRINT_STEPS.map(step => <KaizenReveal key={step.id} className={styles.step}>
              <div className="flex items-center gap-4 text-sm font-semibold text-[#0142b7]"><span>{step.num}</span><span>{step.label}</span></div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              {step.points.map(point => <div key={point} className="mt-2 flex gap-3 text-sm"><Check size={17} className="shrink-0 text-[#0142b7]"/>{point}</div>)}
            </KaizenReveal>)}
          </div>
        </div>
      </section>

      <section id="services" className={styles.services}>
        <div className={styles.wrap}>
          <div className={styles.label}>Services</div>
          <h2 className={styles.display}>What we build<span>.</span></h2>
          <div className={styles.serviceGrid}>
            <div>{SERVICE_PILLARS.map((svc,index) =>
              <div key={svc.title} className={styles.service}>
                <button aria-expanded={service === index} onClick={() => setService(service === index ? -1 : index)}>
                  <svc.icon size={24}/>{svc.title}<ChevronDown className="ml-auto shrink-0"/>
                </button>
                <div className={styles.fold} aria-hidden={service !== index}>
                  <div><div className={styles.details}>
                    <p>{svc.desc}</p>
                    <div className="mt-4 text-sm font-medium text-[#0142b7]">{svc.tags.join("  /  ")}</div>
                  </div></div>
                </div>
              </div>
            )}</div>
            <ServicePreview key={service} index={service}/>
          </div>
          <nav aria-label="Service pages" className="mb-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200 pt-6">
            {offerings.map(item => <a key={item.path} href={item.path} className="inline-flex items-center gap-1 text-sm font-semibold hover:text-[#0142b7]">{item.title}<ArrowUpRight size={15}/></a>)}
          </nav>
          <a href="/pricing" className="inline-flex items-center gap-2 font-semibold text-[#0142b7] hover:underline">Plans & pricing <ArrowUpRight size={18}/></a>
        </div>
      </section>

      {/* 5. INCLUDED IN EVERY BUILD */}
      <section id="included" className="border-b border-[#E1E5EB] bg-[#F4F7FC]/60">
        <KaizenReveal className="mx-auto max-w-[1280px] px-5 pt-[88px] pb-16 sm:px-8 sm:pt-[108px]">
          <h2 className="text-[28px] font-semibold tracking-[-0.035em] text-[#131418] sm:text-[34px]">
            Included in every build.
          </h2>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-[#E1E5EB] bg-white px-4 py-3.5 text-[14px] font-medium text-[#131418]"
              >
                <Check className="h-4 w-4 shrink-0 text-[#0142B7]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </KaizenReveal>
      </section>

      <section id="faq" className={styles.faq}>
        <KaizenReveal className={styles.wrap}>
          <div>
            <div className={styles.label}>FAQ</div>
            <h2 className={styles.display}>Before we<br/>start<span>.</span></h2>
            <button className={styles.ask} onClick={onOpenScope}>Discuss your project <ArrowUpRight size={18}/></button>
          </div>
          <div>
            {FAQS.map(({q,a}, i) => (
              <div className={styles.question} key={q}>
                <h3>
                  <button aria-expanded={openFaq === i} aria-controls={"answer-"+i}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <small>0{i+1}</small>{q}<span><Plus size={20}/></span>
                  </button>
                </h3>
                <div id={"answer-"+i} aria-hidden={openFaq !== i} className={styles.fold}>
                  <div><p>{a}</p></div>
                </div>
              </div>
            ))}
          </div>
        </KaizenReveal>
      </section>


      <section className={styles.closing}>
        <KaizenReveal className={styles.wrap}>
          <h2 className={styles.display}>See your idea<br/>on screen.</h2>
          <p className="mt-6 max-w-md text-lg">Start with a free preview of your homepage or the first screen of your app.</p>
          <button onClick={onOpenScope} className="mt-8 inline-flex cursor-pointer items-center gap-4 rounded-full bg-white px-6 py-4 font-semibold text-[#0142b7] hover:bg-[#e7efff]">Get a free preview <ArrowUpRight/></button>
        </KaizenReveal>
      </section>

      {/* FULL-SCREEN PROJECT VIDEO PREVIEW MODAL */}
      {selectedProject && (
        <dialog ref={preview} onCancel={() => setSelectedProject(null)}
          aria-modal="true"
          aria-label={`${selectedProject.title} preview`}
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 m-auto w-[94vw] max-w-4xl max-h-[90dvh] overflow-auto rounded-[28px] backdrop:bg-[#131418]/80 backdrop:backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-[28px] border border-white/15 bg-white shadow-[0_32px_90px_-24px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center justify-between border-b border-[#E1E5EB] px-6 py-4">
              <div>
                <span className="text-[11.5px] font-semibold text-[#0142B7]">
                  {selectedProject.categoryLabel}
                </span>
                <h3 className="text-[20px] font-semibold tracking-[-0.025em] text-[#131418]">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setSelectedProject(null)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F4F7FC] text-[#131418] hover:bg-[#E1E5EB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-[16/9] w-full bg-[#131418]">
              <video
                src={selectedProject.clip}
                poster={selectedProject.image}
                autoPlay
                loop
                controls
                playsInline
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <p className="max-w-[58ch] text-[14.5px] leading-[1.55] text-[#727374]">
                {selectedProject.summary}
              </p>

              <button
                type="button"
                onClick={() => {
                  setSelectedProject(null);
                  onOpenScope();
                }}
                className="kaizen-pill-btn inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#0142B7] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#01328C]"
              >
                <span>Build something similar</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </dialog>
      )}
    </main>
  );
}
