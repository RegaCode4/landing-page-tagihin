import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
  const lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
  });

  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const onAnchorClick = (event: Event) => {
    const link = event.currentTarget as HTMLAnchorElement;
    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    const target = document.querySelector<HTMLElement>(hash);
    if (!target) return;
    event.preventDefault();
    lenis.scrollTo(hash === "#beranda" ? 0 : target, {
      offset: hash === "#beranda" ? 0 : -24,
    });
    history.pushState(null, "", hash);
  };

  const anchorLinks = gsap.utils.toArray<HTMLAnchorElement>(
    'a[href^="#"]:not(.skip-link):not(.preview-link)',
  );
  anchorLinks.forEach((link) => link.addEventListener("click", onAnchorClick));

  const reveal = (
    targets: gsap.TweenTarget,
    trigger: gsap.DOMTarget,
    vars: gsap.TweenVars = {},
    start = "top 85%",
  ) =>
    gsap.from(targets, {
      y: 28,
      autoAlpha: 0,
      duration: 0.65,
      ease: "power2.out",
      ...vars,
      scrollTrigger: { trigger, start, once: true },
    });

  // 1. Navbar & Hero entrance + scroll parallax
  gsap
    .timeline({ defaults: { duration: 0.75, ease: "power3.out" } })
    .from(".site-header", { y: -18, autoAlpha: 0, duration: 0.5 })
    .from(".hero-content > *", { y: 28, autoAlpha: 0, stagger: 0.1 }, "-=0.25")
    .from(".hero-backdrop", { scale: 1.06, autoAlpha: 0, duration: 1, ease: "power2.out" }, "-=0.55")
    .from(".hero-phones", { y: 48, scale: 0.96, autoAlpha: 0, duration: 0.9 }, "-=0.8");

  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    })
    .to(".hero-phones", { yPercent: -10, ease: "none" }, 0)
    .to(".hero-backdrop", { yPercent: 12, ease: "none" }, 0);

  // 2. Features
  reveal(".features-intro > *", ".features-intro", { stagger: 0.1 });
  gsap.utils.toArray<HTMLElement>(".feature-card").forEach((card) => {
    const rows = card.querySelectorAll(".demo-row");
    const tl = gsap.timeline({
      scrollTrigger: { trigger: card, start: "top 86%", once: true },
    });
    tl.from(card, { y: 36, autoAlpha: 0, duration: 0.65, ease: "power2.out" });
    if (rows.length) {
      tl.from(rows, { x: 16, autoAlpha: 0, stagger: 0.08, duration: 0.45, ease: "power2.out" }, "-=0.35");
    }
  });

  // 3. Benefits
  reveal(".benefits-section .section-heading > *", ".benefits-section .section-heading", { stagger: 0.08 });
  reveal(".benefits-section .info-card", ".benefits-section .five-grid", { y: 32, stagger: 0.09 });

  // 4. Workflow
  reveal("#cara-kerja .section-heading > *", "#cara-kerja .section-heading", { stagger: 0.08 });
  reveal("#cara-kerja .info-card", "#cara-kerja .steps-grid", { y: 32, stagger: 0.09 });
  reveal("#cara-kerja .flow-note", "#cara-kerja .flow-note", { y: 20, duration: 0.55 }, "top 90%");

  // 5. Gallery
  reveal("#tampilan-aplikasi .section-heading > *", "#tampilan-aplikasi .section-heading", { stagger: 0.08 });
  reveal(
    "#tampilan-aplikasi .preview-link",
    ".preview-nav",
    { y: 16, stagger: 0.07, duration: 0.45, clearProps: "transform" },
    "top 88%",
  );
  reveal(
    "#tampilan-aplikasi .screen-card",
    ".screens-grid",
    { y: 44, scale: 0.96, stagger: 0.12, duration: 0.75, ease: "power3.out" },
    "top 82%",
  );

  // 6. Use Cases
  reveal(".use-cases .section-heading > *", ".use-cases .section-heading", { stagger: 0.08 });
  reveal(".use-cases .use-card", ".use-grid", { y: 32, stagger: 0.1 });
  reveal(".use-cases .pilot-box", ".pilot-box", { y: 28 }, "top 88%");

  // 7. FAQ
  reveal("#faq .section-heading > *", "#faq .section-heading", { stagger: 0.08 });
  reveal("#faq .faq-list details", ".faq-list", { y: 20, stagger: 0.07, duration: 0.5 });

  const onFaqToggle = () => ScrollTrigger.refresh();
  const faqItems = gsap.utils.toArray<HTMLDetailsElement>("#faq details");
  faqItems.forEach((item) => item.addEventListener("toggle", onFaqToggle));

  // 8. Final CTA & Footer
  gsap
    .timeline({
      scrollTrigger: { trigger: ".cta-box", start: "top 85%", once: true },
    })
    .from(".cta-box", { y: 36, scale: 0.97, autoAlpha: 0, duration: 0.7, ease: "power3.out" })
    .from(".cta-box > *", { y: 18, autoAlpha: 0, stagger: 0.08, duration: 0.5, ease: "power2.out" }, "-=0.4");

  reveal(".footer-grid > *", ".site-footer", { y: 20, stagger: 0.08, duration: 0.55 }, "top 92%");

  return () => {
    anchorLinks.forEach((link) => link.removeEventListener("click", onAnchorClick));
    faqItems.forEach((item) => item.removeEventListener("toggle", onFaqToggle));
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
});
