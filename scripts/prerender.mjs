import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { FAQS } from "../lib/faq.js";
import { render } from "../dist-ssr/render.js";
import { personalProjects, rijal, studies, offerings } from "../lib/work.js";
import { origin, instagram, clutch, guide, serverInfo, capabilities, resource, protocolVersion } from "../lib/agency.js";

const pages = {
  ...Object.fromEntries([...studies, ...offerings].map(item => [item.path, [item.seo, item.description]])),
  "/": ["Web Design & Custom Software in Hyderabad | KAIZEN Labs", "KAIZEN Labs builds websites, online stores and management software in Hyderabad. Explore our work and request a free preview before you pay."],
  "/pricing": ["Website & Software Plans and Pricing | KAIZEN Labs", "Compare website, management system and custom AI software plans. Get a free preview and a fixed quote based on your project scope."],
  "/about": ["About KAIZEN Labs | Hyderabad Design & Software Studio", "See how KAIZEN Labs designs websites and business tools, from a working preview to membership and billing software for RAWR Gym."],
  "/contact": ["Contact KAIZEN Labs | Request a Free Project Preview", "Contact KAIZEN Labs on WhatsApp or send a project brief for your website, online store or business software."],
  "/terms": ["Project Terms | KAIZEN Labs", "How KAIZEN Labs handles previews, project quotes, timelines and ownership of your domain, data and source code."],
};

const company = {
  foundingDate: "2025",
  sameAs: [instagram, clutch],
  "@type": "Organization", "@id": origin + "/#studio", name: "KAIZEN Labs", url: origin + "/",
  logo: origin + "/brand/kaizen-mark.png", telephone: "+916301633463",
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" },
};
const studio = { "@id": company["@id"] };
const site = { "@type": "WebSite", "@id": origin + "/#website", url: origin + "/", name: company.name, publisher: studio };
const template = await readFile("dist/index.html", "utf8");
const escape = text => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const jsonLd = node => '<script type="application/ld+json">' + JSON.stringify({ "@context": "https://schema.org", ...node }).replaceAll("<", "\\u003c") + "</script>";

for (const [path, [title, description]] of Object.entries(pages)) {
  const url = origin + path;
  const type = { "/about": "AboutPage", "/contact": "ContactPage" }[path] || "WebPage";
  const nodes = [company, site, { "@type": type, url, name: title, description, about: studio, isPartOf: { "@id": site["@id"] } }];
  for (const item of offerings) {
    if (path === "/" || path === "/pricing" || path === item.path) {
      nodes.push({ "@type": "Service", name: item.title, description: item.description, provider: studio, url: origin + item.path });
    }
  }
  const isCase = studies.some(item => item.path === path);
  const personal = personalProjects.find(item => item.path === path);
  const isRijal = path === rijal.path;
  const caseImage = personal ? personal.image : isRijal ? rijal.image : "/showcase/images/rawr-floor.webp";
  if (isCase) {
    nodes.push({ "@type": "Article", headline: title, description, author: studio, publisher: studio,
      mainEntityOfPage: url, image: origin + caseImage,
      about: personal ? { "@type": "WebApplication", name: personal.title, url: personal.url } : isRijal ? { "@type": "WebApplication", name: rijal.title, url: rijal.url, creator: studio } : { "@type": "ExerciseGym", name: "RAWR Gym", url: "https://rawrgym.in/" } });
  }
  if (path === "/") {
    nodes.push({ "@type": "FAQPage", url: url + "#faq", mainEntity: FAQS.map(({q, a}) => ({
      "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
    })) });
  }
  const meta = [
    '<title>' + escape(title) + '</title>',
    '<meta name="description" content="' + escape(description) + '">',
    '<link rel="canonical" href="' + url + '">',
    ...Object.entries({title, description, url, type: isCase ? "article" : "website", site_name: company.name, image: origin + (isCase ? caseImage : "/brand/kaizen-logo-primary.webp")}).map(
      ([key, value]) => '<meta property="og:' + key + '" content="' + escape(value) + '">'
    ),
    '<meta name="twitter:card" content="summary">',
    ...nodes.map(jsonLd),
  ].join("\n  ");
  const html = template.replace(/<title>.*?<\/title>|<meta (?:name="description"|property="og:[^"]+")[^>]*>/g, "")
    .replace("</head>", () => meta + "\n</head>")
    .replace('<div id="root"></div>', () => '<div id="root">' + render(path) + '</div>');
  if ((html.match(/<h1[ >]/g) || []).length !== 1) throw Error("Expected one heading for " + path);
  await mkdir("dist" + path.slice(0, path.lastIndexOf("/")), { recursive: true });
  await writeFile("dist" + (path === "/" ? "/index" : path) + ".html", html);
}
// Vercel resolves an existing index.html before conditional rewrites.
// Keep Vite's normal index for local preview, route both formats on Vercel.
if (process.env.VERCEL === "1") await rename("dist/index.html", "dist/home.html");
await mkdir("dist/.well-known/mcp", { recursive: true });
await writeFile("dist/.well-known/mcp/server-card.json", JSON.stringify({
  $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
  version: "1.0", name: serverInfo.name, protocolVersion, serverInfo, capabilities,
  description: "Read the public KAIZEN Labs studio guide.",
  endpoint: origin + "/api/mcp", transport: { type: "streamable-http", endpoint: "/api/mcp" },
  authentication: { required: false, schemes: [] }, resources: [resource],
}, null, 2));
await writeFile("dist/llms.txt", guide);
await writeFile("dist/guide.md", guide);
