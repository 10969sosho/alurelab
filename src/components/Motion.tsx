"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    reveals.forEach((el) => {
      gsap.fromTo(el, { y: 35, opacity: 0 }, {
        y: 0, opacity: 1, duration: .8, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });
    gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el, i) => {
      gsap.to(el, { y: i % 2 ? 13 : -13, rotate: i % 2 ? 1.5 : -1.5, duration: 2.8 + i * .15, repeat: -1, yoyo: true, ease: "sine.inOut" });
    });

    // Scroll-linked choreography: progress follows the scrollbar in both directions.
    gsap.to(".hero-copy", { y: -90, opacity: .25, scale: .95, force3D: true, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom 25%", scrub: .45 } });
    gsap.to(".hero-visual", { y: -130, scale: 1.08, force3D: true, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom 15%", scrub: .5 } });
    gsap.fromTo(".old-way", { x: -70, rotate: -5, opacity: .35 }, { x: 0, rotate: -1, opacity: 1, duration: .85, ease: "power3.out", scrollTrigger: { trigger: ".compare", start: "top 78%", once: true } });
    gsap.fromTo(".new-way", { x: 70, rotate: 5, opacity: .35 }, { x: 0, rotate: 1, opacity: 1, duration: .85, ease: "power3.out", scrollTrigger: { trigger: ".compare", start: "top 78%", once: true } });
    gsap.fromTo(".feature-card", { y: 65, scale: .94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, stagger: .055, duration: .65, force3D: true, ease: "power3.out", scrollTrigger: { trigger: ".bento", start: "top 82%", once: true } });
    gsap.fromTo(".laptop-wrap", { scale: .78, rotateX: 12, y: 100 }, { scale: 1, rotateX: 0, y: 0, force3D: true, ease: "none", scrollTrigger: { trigger: ".dashboard-section", start: "top 72%", end: "58% 58%", scrub: .55 } });
    gsap.fromTo(".step", { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: .1, duration: .65, ease: "power3.out", scrollTrigger: { trigger: ".steps", start: "top 82%", once: true } });
    gsap.fromTo(".quote", { y: 70, rotate: 3, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, stagger: .1, duration: .7, ease: "power3.out", scrollTrigger: { trigger: ".quote-grid", start: "top 82%", once: true } });

    const media = gsap.matchMedia();
    media.add("(min-width: 701px) and (prefers-reduced-motion: no-preference)", () => {
      const track = document.querySelector<HTMLElement>(".store-track");
      if (!track) return;
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, { x: () => -distance(), force3D: true, ease: "none", scrollTrigger: { trigger: ".showcase", start: "top top", end: () => `+=${distance()}`, pin: true, scrub: .55, anticipatePin: 1, invalidateOnRefresh: true } });
    });
    return () => { gsap.ticker.remove(tick); lenis.destroy(); ScrollTrigger.getAll().forEach((s) => s.kill()); };
  }, []);
  return <>{children}</>;
}

export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const counter = { value: 0 };
    const timeline = gsap.timeline({
      onComplete: () => { document.body.style.overflow = ""; root.current?.remove(); },
    });
    timeline.to(counter, { value: 100, duration: 1.45, ease: "power3.inOut", onUpdate: () => setProgress(Math.round(counter.value)) })
      .to(".loader-ring", { scale: 10, opacity: 0, duration: .75, ease: "power4.in" }, "-=.05")
      .to(".loader-brand span", { y: -80, opacity: 0, stagger: .035, duration: .55, ease: "power3.in" }, "<")
      .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: .8, ease: "power4.inOut" }, "-=.25");
    return () => { timeline.kill(); document.body.style.overflow = ""; };
  }, []);
  return <div ref={root} className="loader" aria-label="Loading ALURELAB"><div className="loader-mesh"/><div className="loader-ring"><b>A</b></div><div className="loader-brand">{"ALURELAB".split("").map((x,i) => <span key={i}>{x}</span>)}</div><div className="loader-progress"><i style={{ width: `${progress}%` }}/><span>{String(progress).padStart(3,"0")}</span></div></div>;
}

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer:fine)").matches) return;
    const move = (e: MouseEvent) => gsap.to(dot.current, { x: e.clientX, y: e.clientY, duration: .18, ease: "power2.out" });
    const hover = (e: MouseEvent) => {
      const active = (e.target as HTMLElement).closest("a,button,.feature-card,.why-card,.store-preview,.quote");
      gsap.to(dot.current, { scale: active ? 2.5 : 1, backgroundColor: active ? "#00d2ff" : "#6c63ff", duration: .3 });
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", hover);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", hover); };
  }, []);
  return <div ref={dot} className="cursor" aria-hidden />;
}

export function MagneticButton({ children, href = "#pricing", secondary = false }: { children: React.ReactNode; href?: string; secondary?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: React.MouseEvent) => {
    if (!window.matchMedia("(pointer:fine)").matches) return;
    const box = ref.current!.getBoundingClientRect();
    gsap.to(ref.current, { x: (e.clientX - box.left - box.width / 2) * .18, y: (e.clientY - box.top - box.height / 2) * .18, duration: .3 });
  };
  return <a ref={ref} href={href} onMouseMove={move} onMouseLeave={() => gsap.to(ref.current, { x: 0, y: 0, duration: .5, ease: "elastic.out(1,.35)" })} className={`magnetic ${secondary ? "magnetic-secondary" : ""}`}><span>{children}</span></a>;
}

export function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    if (!window.matchMedia("(pointer:fine)").matches) return;
    const b = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty("--mx", `${e.clientX - b.left}px`);
    ref.current!.style.setProperty("--my", `${e.clientY - b.top}px`);
    gsap.to(ref.current, { rotateY: ((e.clientX - b.left) / b.width - .5) * 7, rotateX: -((e.clientY - b.top) / b.height - .5) * 7, duration: .4, transformPerspective: 900 });
  };
  return <div ref={ref} onMouseMove={move} onMouseLeave={() => gsap.to(ref.current, { rotateX: 0, rotateY: 0, duration: .6 })} className={className}>{children}</div>;
}

export function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const value = { n: 0 };
    const tween = gsap.to(value, { n: end, duration: 2, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 90%", once: true }, onUpdate: () => { if (ref.current) ref.current.textContent = `${Math.floor(value.n).toLocaleString("id-ID")}${suffix}`; } });
    return () => { tween.kill(); };
  }, [end, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export function Accordion({ question, children }: { question: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return <div className={`faq-item ${open ? "open" : ""}`}><button onClick={() => setOpen(!open)} aria-expanded={open}><span>{question}</span><span className="faq-plus">+</span></button><div className="faq-answer"><div>{children}</div></div></div>;
}
