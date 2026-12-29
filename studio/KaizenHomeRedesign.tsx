import { ContactLinks } from "./PhoneLink";
import { KaizenReelHero } from "./KaizenReelHero";
import { clutch } from "../lib/agency.js";
import { useState } from "react";
import { ArrowUp } from "lucide-react";
import styles from "./KaizenSections.module.css";
import { KaizenHeader } from "./KaizenHeader";
import { KaizenHomeSections } from "./KaizenHomeSections";
import { WhatsAppButton } from "./WhatsAppButton";
import { KaizenScopeModal } from "./KaizenArchitecture";

const year = new Date().getFullYear();

export function KaizenHomeRedesign() {
  const [scopeOpen, setScopeOpen] = useState(false);

  return (
    <div id="home" className="min-h-screen bg-white text-[#131418] selection:bg-[#0142B7] selection:text-white">
      <KaizenHeader onOpenScope={() => setScopeOpen(true)} />

      <KaizenReelHero onStart={() => setScopeOpen(true)} />

      <KaizenHomeSections onOpenScope={() => setScopeOpen(true)} />

      <footer id="footer" className={styles.footer}>
        <div className={styles.wrap}>
          <div className={styles.links}>
            <nav aria-label="Footer">
              <a href="#work">Work</a>
              <a href="#services">Services</a>
              <a href="/pricing">Pricing</a>
              <a href="/about">About</a>
              <a href="/contact">Contact</a>
              <a href="/terms">Terms</a>
              <a href="#faq">FAQ</a>
              <a href={clutch}>Clutch</a>
            </nav>
          </div>
          <a className={styles.signature} href="#home" aria-label="KAIZEN LABS home"
            onPointerMove={event => {
              const el = event.currentTarget;
              const rect = el.getBoundingClientRect();
              el.style.setProperty("--x", (event.clientX - rect.left) + "px");
              el.style.setProperty("--y", (event.clientY - rect.top) + "px");
            }}>
            <span/><span/><span/>
          </a>
          <div className={styles.base}>
            <span>© {year} Kaizen Labs</span>
            <ContactLinks />
            <a href="#home">Back to top <ArrowUp size={17}/></a>
          </div>
        </div>
      </footer>


      <WhatsAppButton />
      <KaizenScopeModal open={scopeOpen} onClose={() => setScopeOpen(false)} />
    </div>
  );
}
