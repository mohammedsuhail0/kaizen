import { useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { KaizenHomeRedesign } from "./KaizenHomeRedesign";
import { KaizenPricingPage } from "./KaizenPricingPage";

const pricing = location.pathname.replace(/\/$/, "") === "/pricing";
if (pricing) document.title = "Plans & Pricing | KAIZEN LABS";
const oldLinks: Record<string, string> = { hero:"home", demos:"work", quotation:"faq" };
const target = location.hash.slice(1) || new URLSearchParams(location.search).get("section");
export function Site() {
  useLayoutEffect(() => {
    if (!target) return;
    const id = Object.hasOwn(oldLinks, target) ? oldLinks[target] : target;
    const section = document.getElementById(id);
    if (!section) return;
    section.scrollIntoView({ behavior: "instant" });
    const initialHash = location.hash;
    document.fonts.ready.then(() => {
      if (location.hash === initialHash && Math.abs(section.getBoundingClientRect().top) < 160) {
        section.scrollIntoView({ behavior: "instant" });
      }
    });
  }, []);
  return pricing ? <KaizenPricingPage/> : <KaizenHomeRedesign/>;
}

if (target === "bundles") location.replace("/pricing");
else createRoot(document.getElementById("root")!).render(<Site/>);
