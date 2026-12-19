import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import styles from "./ReelControl.module.css";
import { useEffect, useRef, useState } from "react";

export function KaizenReelHero({ onStart }: { onStart: () => void }) {
  const reel = useRef<HTMLVideoElement>(null);
  const manualPause = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = reel.current!;
    manualPause.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let inView = false;
    const update = () => {
      if (inView && !document.hidden) {
        if (!manualPause.current) void video.play().catch(() => {});
      } else if (!video.paused) {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-[#e1e5eb] bg-white">
      <div className="mx-auto grid max-w-[1664px] items-center gap-9 px-[6%] pt-28 pb-12 sm:gap-12 sm:pt-32 sm:pb-16 lg:min-h-[90svh] lg:grid-cols-[38fr_62fr] lg:gap-[2.5%] lg:pl-[4%] lg:pr-[2.5%] lg:pt-36 lg:pb-24" style={{ fontFamily: "var(--font-inter)" }}>
        <div>
          <div className="flex items-center gap-3 text-[12px] font-semibold tracking-[.13em] text-[#0142B7] uppercase">
            <span aria-hidden className="ml-1 h-3.5 w-1.5 -skew-x-[32deg] bg-current shadow-[9px_0_currentColor,18px_0_currentColor] mr-4" />
            Design & development
          </div>
          <h1 id="hero-title" className="mt-6 text-[clamp(2rem,10.2vw,4.5rem)] leading-[1.04] font-bold tracking-[-.055em] lg:text-[min(4.5vw,4.75rem)]" style={{ fontFamily: "var(--font-manrope)" }}>
            Websites that<br />bring clients in.<br />
            <span className="text-[#0142B7]">Software that<br />runs the place.</span>
          </h1>
          <p className="mt-4 sm:mt-6 max-w-[27rem] text-[16px] leading-[1.65] text-[#515762] lg:text-[16px]">
            We build websites, online stores and custom tools for the work behind each sale, from bookings to billing.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 sm:mt-8 sm:gap-x-6 gap-y-4 text-sm font-semibold">
            <button onClick={onStart} className="flex cursor-pointer items-center gap-3 rounded-full bg-[#0142B7] px-4 py-3.5 sm:px-5 sm:py-4 text-white transition-colors hover:bg-[#00338f]">Start a project <ArrowUpRight size={18}/></button>
            <a href="#work" className="flex items-center gap-2 py-3 hover:text-[#0142B7]">View work <ArrowDown size={16}/></a>
          </div>
        </div>
        <figure className="relative -mx-[4.5%] min-w-0 lg:mx-0">
          <div aria-hidden className="absolute -inset-x-[20%] -inset-y-[30%] -z-10 bg-[radial-gradient(ellipse,#c3d8ff_0%,transparent_70%)]" />
          <div aria-hidden className="absolute -top-[10%] -right-[4%] -z-10 flex h-[115%] w-[72%] -skew-x-[22deg] gap-[3%]">
            <div className="w-[8%] bg-[#0142B7]/20"/><div className="w-[12%] bg-[#0142B7]/55"/><div className="flex-1 bg-[#0142B7]"/>
          </div>
          <div className="relative overflow-hidden rounded-[18px] bg-white p-1.5 shadow-[0_12px_32px_-10px_#0c285a38] lg:p-2">
            <video ref={reel} muted loop playsInline preload="none" poster="/showcase/kaizen-poster.webp"
              className="block aspect-video w-full rounded-xl bg-white" aria-label="Kaizen Labs project showreel"
              onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
            >
              <source media="(max-width: 767px)" src="/showcase/studio-720.mp4" type="video/mp4"/>
              <source src="/showcase/studio-1200.mp4" type="video/mp4"/>
            </video>
            <button
              type="button"
              className={styles.control} data-paused={!playing}
              aria-label={playing ? "Pause reel" : "Play reel"}
              onPointerMove={event => {
                if (event.pointerType !== "mouse") return;
                const button = event.currentTarget;
                const bounds = button.getBoundingClientRect();
                button.style.setProperty("--x", (event.clientX - bounds.left) + "px");
                button.style.setProperty("--y", (event.clientY - bounds.top) + "px");
              }}
              onClick={() => {
                const video = reel.current;
                manualPause.current = !video?.paused;
                if (video?.paused) void video.play().catch(() => {});
                else video?.pause();
              }}
            >
              <span aria-hidden="true">
                {playing ? <Pause size={18} fill="currentColor"/> : <Play size={18} fill="currentColor"/>}
              </span>
            </button>
          </div>
        </figure>
      </div>
    </section>
  );
}
