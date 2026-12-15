/* =========================================================
   GS LOURES · movimento (Lenis + GSAP ScrollTrigger)
   Mesmo esqueleto do 5M: se as bibliotecas falharem ou se o
   visitante pediu menos movimento, o site fica estático.
   ========================================================= */
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !window.gsap || !window.ScrollTrigger) {
    document.documentElement.classList.add("no-motion");
    return;
  }
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- scroll suave ---------- */
  if (window.Lenis) {
    const lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    window.__lenis = lenis;
    if (document.documentElement.classList.contains("has-intro")) lenis.stop();
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute("href").length < 2) return;
      const el = document.querySelector(a.getAttribute("href"));
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -80 }); }
    });
  }

  /* ---------- parallax genérico: data-speed ---------- */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 761px)", () => {
    gsap.utils.toArray("[data-speed]").forEach((el) => {
      gsap.to(el, {
        yPercent: () => -120 * parseFloat(el.dataset.speed), ease: "none",
        scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  });

  /* ---------- títulos das páginas interiores: linhas sobem ---------- */
  gsap.utils.toArray(".page-hero .display, .shop-hero .display").forEach((h) => {
    gsap.from(h, { yPercent: 40, opacity: 0, duration: 1.1, ease: "expo.out", delay: 0.1 });
  });
  gsap.utils.toArray(".page-crest").forEach((c) => {
    // entra a rodar um pouco e fica sempre inteiro dentro da faixa (sem deriva com o scroll)
    gsap.from(c, { y: 40, rotate: 12, opacity: 0, duration: 1.4, ease: "expo.out", delay: 0.2, clearProps: "transform" });
  });

  if (document.body.dataset.page !== "home") {
    addEventListener("load", () => ScrollTrigger.refresh());
    return;
  }

  /* ---------- hero: o emblema materializa-se ---------- */
  const hasIntro = document.documentElement.classList.contains("has-intro");
  const heroIn = gsap.timeline({ paused: hasIntro, delay: hasIntro ? 0.15 : 0 });
  heroIn
    .from(".h-logo-in", { opacity: 0, scale: 0.9, y: 30, filter: "blur(14px)", duration: 1.4, ease: "expo.out", clearProps: "filter" }, 0)
    .from(".h-title .line > span", { yPercent: 115, duration: 1.3, ease: "expo.out", stagger: 0.09 }, 0.25)
    .from(".h-meta > *", { y: 16, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.08 }, 0.7);
  if (hasIntro) addEventListener("intro:done", () => heroIn.play(), { once: true });
  const heroST = { trigger: ".h-hero", start: "top top", end: "bottom top", scrub: true };
  gsap.to(".h-logo", { yPercent: 18, scale: 0.82, opacity: 0.35, ease: "none", scrollTrigger: heroST });
  gsap.to(".h-title", { yPercent: -30, ease: "none", scrollTrigger: { ...heroST } });
  gsap.to(".h-meta", { opacity: 0, ease: "none", scrollTrigger: { trigger: ".h-hero", start: "top top", end: "40% top", scrub: true } });

  /* ---------- marquee gigante: linhas em sentidos opostos ---------- */
  gsap.utils.toArray(".bm-row").forEach((row, i) => {
    gsap.fromTo(row, { xPercent: i % 2 ? -28 : 0 }, {
      xPercent: i % 2 ? 0 : -28, ease: "none",
      scrollTrigger: { trigger: ".big-marquee", start: "top bottom", end: "bottom top", scrub: true },
    });
  });
  gsap.fromTo(".bm-photo", { scale: 0.75, rotate: -4 }, {
    scale: 1, rotate: 0, ease: "none",
    scrollTrigger: { trigger: ".big-marquee", start: "top bottom", end: "center center", scrub: true },
  });

  /* ---------- assinatura "Somos Sportivo" escreve-se com o scroll ---------- */
  const sig = document.querySelector(".bm-sign text");
  if (sig) {
    const len = 2600;
    gsap.set(sig, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(sig, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".big-marquee", start: "top 55%", end: "center 30%", scrub: true } });
  }

  /* ---------- manifesto: palavras acendem uma a uma ---------- */
  gsap.to(".manifesto .w", {
    opacity: 1, ease: "none", stagger: 0.1,
    scrollTrigger: { trigger: ".manifesto p", start: "top 80%", end: "bottom 50%", scrub: true },
  });

  /* ---------- plantel: galeria horizontal presa ao ecrã ---------- */
  mm.add("(min-width: 861px)", () => {
    const track = document.querySelector(".hs-inner");
    if (!track) return;
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {
      x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: ".hs", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true },
    });
  });

  /* ---------- jogar / vestir: fotos entram pelos lados ---------- */
  [[".split-img--l", -1], [".split-img--r", 1]].forEach(([sel, side]) => {
    gsap.timeline({ scrollTrigger: { trigger: ".split", start: "top bottom", end: "bottom top", scrub: 0.6 } })
      .fromTo(sel, { xPercent: 50 * side, yPercent: 12, rotate: 9 * side }, { xPercent: 0, yPercent: 0, rotate: 0, ease: "power2.out" })
      .to(sel, { xPercent: -14 * side, yPercent: -10, rotate: -4 * side, ease: "none" });
  });

  /* ---------- CTA: título cresce ao entrar ---------- */
  gsap.fromTo(".cta .display", { scale: 0.86 }, {
    scale: 1, ease: "none",
    scrollTrigger: { trigger: ".cta", start: "top bottom", end: "center center", scrub: true },
  });

  addEventListener("load", () => ScrollTrigger.refresh());
})();
