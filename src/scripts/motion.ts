import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function initMotion() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.getElementById("site-header");
  const progress = document.getElementById("progress");

  const onScroll = (y: number) => {
    header?.classList.toggle("bg-background/90", y > 40);
    header?.classList.toggle("backdrop-blur", y > 40);
    header?.classList.toggle("border-b", y > 40);
    header?.classList.toggle("border-brass/30", y > 40);
  };
  onScroll(window.scrollY);

  if (reduced) {
    window.addEventListener("scroll", () => onScroll(window.scrollY), { passive: true });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Smooth scroll
  const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  lenis.on("scroll", ({ scroll }: { scroll: number }) => onScroll(scroll));
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // Progress hairline
  if (progress) gsap.to(progress, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

  // Generic reveals (stagger children when data-reveal="stagger")
  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
    const delay = Number(el.dataset.delay || 0);
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1.1, delay, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });

  // Letter-by-letter headline reveal
  gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
    const text = el.textContent || "";
    el.setAttribute("aria-label", text);
    el.innerHTML = text
      .split(" ")
      .map((w) => `<span aria-hidden="true" style="display:inline-block;white-space:nowrap">${[...w].map((c) => `<span class="ch" style="display:inline-block">${c}</span>`).join("")}</span>`)
      .join(" ");
    gsap.from(el.querySelectorAll(".ch"), {
      yPercent: 110, opacity: 0, rotateX: -80, transformOrigin: "50% 100%",
      duration: 1, ease: "power4.out", stagger: 0.025,
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });

  // Parallax images
  gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
    const amt = Number(el.dataset.parallax || 12);
    gsap.fromTo(el, { yPercent: -amt }, {
      yPercent: amt, ease: "none",
      scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
    });
  });

  // Count-up stats
  gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const decimals = (el.dataset.count || "").includes(".") ? 1 : 0;
    const suffix = el.dataset.suffix || "";
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target, duration: 2, ease: "power2.out",
      onUpdate: () => (el.textContent = obj.v.toFixed(decimals) + suffix),
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });

  // SIGNATURE: the coffin door swings open, then you walk through it into the parlor
  const door = document.querySelector<HTMLElement>("[data-door]");
  if (door) {
    const stage = door.closest<HTMLElement>("[data-door-stage]")!;
    const frame = stage.querySelector<HTMLElement>("[data-door-frame]")!;
    const room = stage.querySelector<HTMLElement>("[data-door-room]")!;
    const copy = stage.querySelector<HTMLElement>("[data-door-copy]")!;
    const vignette = stage.querySelector<HTMLElement>("[data-door-vignette]")!;
    gsap.set(copy, { opacity: 0, y: 40 });
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: stage, start: "top top", end: "+=300%", scrub: 1, pin: true, anticipatePin: 1 },
    });
    // 1. The door swings open; the room behind it warms up
    tl.to(door, { rotateY: -112, ease: "power2.inOut", duration: 1 })
      .fromTo(room, { scale: 1.2, filter: "brightness(.25)" }, { scale: 1.05, filter: "brightness(.75)", ease: "power1.out", duration: 1 }, 0)
      // 2. Step through: the doorway grows past the edges of the screen and the room fills your view
      .to(frame, { scale: 6.5, ease: "power2.in", duration: 1.4 }, 1.05)
      .to(door, { opacity: 0, duration: 0.5 }, 1.2)
      .to(room, { scale: 1, filter: "brightness(1)", duration: 1.4 }, 1.05)
      .to(vignette, { opacity: 1, duration: 0.6 }, 1.9)
      // 3. You're inside
      .to(copy, { opacity: 1, y: 0, ease: "power2.out", duration: 0.5 }, 2.25)
      .to({}, { duration: 0.35 });
  }

  // Hero: slow push-in + fade as you leave
  const hero = document.querySelector<HTMLElement>("[data-hero-img]");
  if (hero) {
    gsap.fromTo(hero, { scale: 1.15 }, { scale: 1, duration: 2.4, ease: "power2.out" });
    gsap.to(hero, { yPercent: 18, opacity: 0.35, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
  }

  // Horizontal gallery strip
  const strip = document.querySelector<HTMLElement>("[data-hstrip]");
  if (strip && window.innerWidth >= 768) {
    const wrap = strip.parentElement!;
    gsap.to(strip, {
      x: () => -(strip.scrollWidth - wrap.clientWidth),
      ease: "none",
      scrollTrigger: { trigger: wrap.closest("section"), start: "top top", end: () => `+=${strip.scrollWidth - wrap.clientWidth}`, scrub: 0.6, pin: true, invalidateOnRefresh: true },
    });
  }

  // Ritual steps: roman numerals light up in sequence
  gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
    gsap.fromTo(el.querySelector(".numeral"), { color: "#3a2f22", textShadow: "0 0 0 transparent" }, {
      color: "#c9a24a", textShadow: "0 0 24px rgba(201,162,74,.55)", ease: "none",
      scrollTrigger: { trigger: el, start: "top 75%", end: "top 45%", scrub: true },
    });
  });

  // Magnetic buttons (pointer devices only)
  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll<HTMLElement>(".btn-gold, .btn-ghost").forEach((b) => {
      b.addEventListener("mousemove", (e) => {
        const r = b.getBoundingClientRect();
        gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 });
      });
      b.addEventListener("mouseleave", () => gsap.to(b, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,.4)" }));
    });
  }

  window.addEventListener("load", () => ScrollTrigger.refresh());
}
