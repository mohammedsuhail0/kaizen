import { useLayoutEffect } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import { Page } from "./Pages";
import { registerGuide } from "./webmcp";

const path = location.pathname.replace(/\/$/, "") || "/";
if (path === "/") registerGuide();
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
  return <Page path={path}/>;
}

if (target === "bundles") location.replace("/pricing");
else {
  const root = document.getElementById("root")!;
  if (root.hasChildNodes()) hydrateRoot(root, <Site/>);
  else createRoot(root).render(<Site/>);
}
