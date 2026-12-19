import glass from "./Island.module.css";
import styles from "./MobileMenu.module.css";
import { useEffect, useRef, useState } from "react";
import {
  Menu, X, ArrowUpRight,
  ChevronDown,
  Cpu,
  Monitor,
  Palette,
  Search,
} from "lucide-react";

const MEGA_MENU_COLUMNS = [
  {
    icon: Monitor,
    title: "Websites & e-commerce",
    subtitle: "Business sites, stores and landing pages",
    items: [
      "Website design",
      "Website development",
      "Landing pages",
      "E-commerce development",
      "WordPress development",
      "Website redesign",
      "Website maintenance",
    ],
  },
  {
    icon: Cpu,
    title: "Web apps & AI",
    subtitle: "Portals, CRMs, SaaS and AI features",
    items: [
      "Web app development",
      "SaaS development",
      "Custom CRM & dashboards",
      "AI chatbot integration",
      "API integration",
      "Next.js & React",
    ],
  },
  {
    icon: Search,
    title: "SEO & AI search",
    subtitle: "Found on Google, Maps and AI answers",
    items: [
      "SEO & AI search audit",
      "Technical SEO",
      "AI search optimization",
      "Local SEO",
      "Google Business Profile",
      "Analytics & tracking",
    ],
  },
  {
    icon: Palette,
    title: "Branding & design",
    subtitle: "Logos, identity, documents and UI",
    items: [
      "Brand identity & logo",
      "UI/UX design",
      "Social media profile setup",
      "Company profile & brochures",
    ],
    hasCallout: true,
  },
];

const destinations = [
  ["Home", "/#home"],
  ["Work", "/#work"],
  ["About", "/#about"],
  ["Our process", "/#systems"],
  ["Services", "/#services"],
  ["What's included", "/#included"],
  ["Pricing", "/pricing"],
  ["FAQ", "/#faq"],
] as const;

function MobileMenu({ onContact }: { onContact: () => void }) {
  const menu = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const desktop = matchMedia("(min-width: 64rem)");
    const close = () => menu.current?.close();
    desktop.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, []);

  return (
    <>
      <button className={styles.toggle} type="button" aria-label="Open menu" aria-haspopup="dialog"
        aria-controls="mobile-menu" onClick={() => menu.current?.showModal()}>
        <Menu size={23}/>
      </button>
      <dialog id="mobile-menu" className={styles.panel} ref={menu} aria-label="Site menu"
        onClick={event => { if (event.target === event.currentTarget) menu.current?.close(); }}>
        <div>
          <div className={styles.top}>
            <img src="/brand/kaizen-logo-primary.webp" width={108} height={33} alt="Kaizen Labs"/>
            <button type="button" aria-label="Close menu" onClick={() => menu.current?.close()}><X size={21}/></button>
          </div>
          <nav aria-label="Mobile navigation">
            {destinations.map(([label, href]) => (
              <a key={href} href={href} onClick={() => menu.current?.close()}>
                {label}<ArrowUpRight size={17}/>
              </a>
            ))}
          </nav>
          <button type="button" className={styles.contact} onClick={() => {
            menu.current?.close();
            onContact();
          }}>Contact <ArrowUpRight size={19}/></button>
        </div>
      </dialog>
    </>
  );
}


export function KaizenHeader({
  onOpenScope,
}: {
  onOpenScope: () => void;
}) {
  const pathname = window.location.pathname;
  const [servicesOpen, setServicesOpen] = useState(false);
  const headerWrapRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        headerWrapRef.current &&
        !headerWrapRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isPricing = pathname === "/pricing";

  return (
    <div
      ref={headerWrapRef}
      className="fixed inset-x-0 top-0 z-30 flex flex-col items-center px-4 pt-4 pointer-events-none"
    >
      <header
        className={`${glass.island} relative flex w-full max-w-[480px] justify-between lg:w-fit lg:max-w-full items-center gap-1 rounded-full px-2 py-1 lg:py-2 sm:gap-5 sm:px-4`}
        onPointerMove={event => {
          if (event.pointerType !== "mouse") return;
          const island = event.currentTarget;
          island.style.setProperty("--glint", (event.clientX - island.getBoundingClientRect().left) + "px");
        }}
      >
        {/* Left Navigation */}
        <nav
          aria-label="Primary navigation"
          className="relative z-10 hidden lg:flex items-center gap-0.5 text-[13px] font-semibold text-[#131418]/90 sm:gap-1"
        >
          <a
            href="/#home"
            onClick={() => setServicesOpen(false)}
            className="hidden rounded-full px-2.5 py-1.5 transition-colors hover:bg-[#131418]/6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0142B7] lg:inline-flex"
          >
            Home
          </a>
          <a
            href="/#work"
            onClick={() => setServicesOpen(false)}
            className="hidden rounded-full px-2.5 py-1.5 transition-colors hover:bg-[#131418]/6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0142B7] sm:inline-flex"
          >
            Work
          </a>
          <button
            type="button"
            onClick={() => setServicesOpen((v) => !v)}
            aria-expanded={servicesOpen}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0142B7] ${
              servicesOpen
                ? "border border-[#131418] bg-white/60 text-[#131418]"
                : "border border-transparent hover:bg-[#131418]/6"
            }`}
          >
            <span>Services</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                servicesOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </nav>

        {/* Primary logo */}
        <a
          href="/#home"
          onClick={() => setServicesOpen(false)}
          className="relative z-10 flex shrink-0 items-center rounded-full px-1 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0142B7] lg:px-5"
        >
          <img
            src="/brand/kaizen-logo-primary.webp"
            alt="KAIZEN LABS"
            width={143}
            height={44}
            decoding="async"
            fetchPriority="high"
            className="h-8 w-auto object-contain lg:h-11"
          />
        </a>

        {/* Right Navigation & Free Preview CTA */}
        <div className="relative z-10 flex items-center gap-1 sm:gap-1.5">
          <a
            href="/pricing"
            onClick={() => setServicesOpen(false)}
            className={`hidden rounded-full px-2.5 py-1.5 text-[13px] font-semibold transition-colors hover:bg-[#131418]/6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0142B7] lg:inline-flex ${
              isPricing
                ? "bg-[#E8EEFC] text-[#0142B7]"
                : "text-[#131418]/90"
            }`}
          >
            Pricing
          </a>
          <a
            href="/#about"
            onClick={() => setServicesOpen(false)}
            className="hidden rounded-full px-2.5 py-1.5 text-[13px] font-semibold text-[#131418]/90 transition-colors hover:bg-[#131418]/6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0142B7] lg:inline-flex"
          >
            About
          </a>
          <button
            type="button"
            onClick={() => {
              setServicesOpen(false);
              onOpenScope();
            }}
            className="hidden cursor-pointer rounded-full px-2.5 py-1.5 text-[13px] font-semibold text-[#131418]/90 transition-colors hover:bg-[#131418]/6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0142B7] lg:inline-flex"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => {
              setServicesOpen(false);
              onOpenScope();
            }}
            className="kaizen-pill-btn min-h-10 lg:min-h-0 mr-0.5 ml-1 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0142B7] py-1 pr-1.5 pl-3.5 max-[370px]:py-2.5 max-[370px]:pr-3.5 text-left text-white shadow-[0_8px_22px_-8px_rgba(1,66,183,0.6),inset_0_1px_0_rgba(255,255,255,0.3)] hover:bg-[#01328C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0142B7] sm:pl-4"
          >
            <span className="flex flex-col leading-none">
              <span className="text-[12.5px] font-semibold whitespace-nowrap">
                <span className="hidden sm:inline">Start a build</span>
                <span className="sm:hidden">Start</span>
              </span>
              <span className="hidden lg:block mt-0.5 text-[10px] font-medium whitespace-nowrap text-white/85">
                Free homepage preview
              </span>
            </span>
            <span className="hidden min-[370px]:flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#0142B7]">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </button>
          <MobileMenu onContact={onOpenScope}/>
        </div>
      </header>

      {/* 4-Column Services Mega-Menu Panel */}
      {servicesOpen && (
        <div
          role="menu"
          aria-label="Services menu"
          className={`${glass.island} ${glass.services} hidden lg:block mt-3 max-h-[calc(100dvh-100px)] w-full max-w-[1160px] overflow-y-auto overscroll-contain rounded-[28px]`}
        >
          <div className="grid divide-y divide-[#183a741c] p-6 sm:p-8 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {MEGA_MENU_COLUMNS.map((col, colIdx) => {
              const Icon = col.icon;
              return (
                <div
                  key={col.title}
                  className={`flex flex-col justify-between py-5 first:pt-0 last:pb-0 lg:py-0 ${
                    colIdx === 0
                      ? "lg:pr-6"
                      : colIdx === MEGA_MENU_COLUMNS.length - 1
                      ? "lg:pl-6"
                      : "lg:px-6"
                  }`}
                >
                  <div>
                    <div className="flex items-start gap-3 border-b border-[#183a741c] pb-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/55 shadow-[inset_0_1px_2px_white,0_2px_7px_#0142b710] text-[#0142B7]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-[14.5px] font-semibold tracking-[-0.015em] text-[#131418]">
                          {col.title}
                        </div>
                        <div className="mt-0.5 text-[12px] leading-[1.35] text-[#354158]">
                          {col.subtitle}
                        </div>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {col.items.map((item) => (
                        <li key={item}>
                          <button
                            type="button"
                            onClick={() => {
                              setServicesOpen(false);
                              onOpenScope();
                            }}
                            className="cursor-pointer text-left text-[13.5px] text-[#354158] transition-colors hover:text-[#0142B7]"
                          >
                            {item}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {col.hasCallout && (
                    <div className="mt-6 rounded-2xl bg-[#0142B7] p-5 text-white">
                      <div className="text-[14px] font-semibold">Not sure what you need?</div>
                      <p className="mt-1.5 text-[12.5px] leading-[1.5] text-white/85">
                        We design your homepage free, then suggest the rest.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setServicesOpen(false);
                          onOpenScope();
                        }}
                        className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-white hover:underline"
                      >
                        <span>Get a free preview</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-[#183a741c] px-6 py-4 sm:px-8">
            <a
              href="/#services"
              onClick={() => setServicesOpen(false)}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#131418] hover:text-[#0142B7]"
            >
              <span>All services</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="/pricing"
              onClick={() => setServicesOpen(false)}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#131418] hover:text-[#0142B7]"
            >
              <span>Plans &amp; pricing</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
