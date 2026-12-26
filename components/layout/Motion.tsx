"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const EASE = "cubic-bezier(.2,.8,.2,1)";
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Site-wide motion: cursor light, card spotlight and tilt, scroll reveal, number count-up.
 * Content is never hidden waiting for JS: reveals only play as an element enters the screen.
 */
export function Motion() {
  const aura = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Cursor-reactive light
  useEffect(() => {
    if (reduced() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = 0, y = 0, ax = 0, ay = 0, frame = 0, started = false;
    let card: HTMLElement | null = null;
    let target: Element | null = null;

    const release = () => {
      card?.style.removeProperty("--rx");
      card?.style.removeProperty("--ry");
      card = null;
    };
    const tick = () => {
      frame = 0;
      ax += (x - ax) * 0.12;
      ay += (y - ay) * 0.12;
      if (aura.current) aura.current.style.transform = `translate3d(${ax}px, ${ay}px, 0)`;

      const next = target?.closest<HTMLElement>(".card, .side-card") ?? null;
      if (next !== card) { release(); card = next; }
      if (card) {
        const r = card.getBoundingClientRect();
        const px = x - r.left, py = y - r.top;
        card.style.setProperty("--mx", `${px}px`);
        card.style.setProperty("--my", `${py}px`);
        if (card.matches("a")) {
          card.style.setProperty("--ry", `${((px / r.width - 0.5) * 7).toFixed(2)}deg`);
          card.style.setProperty("--rx", `${((0.5 - py / r.height) * 7).toFixed(2)}deg`);
        }
      }
      if (Math.abs(x - ax) + Math.abs(y - ay) > 0.5) frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY; target = e.target as Element;
      if (!started) { started = true; ax = x; ay = y; aura.current?.classList.add("on"); }
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(frame); release(); };
  }, []);

  // Scroll reveal and count-up, re-armed on every page
  useEffect(() => {
    if (reduced()) return;
    const timers = new Set<number>();
    const restore = new Map<Text, string>();

    const countUp = (el: Element, delay: number) => {
      const node = el.firstChild;
      const m = node instanceof Text ? node.data.match(/^(\d+)(%?)$/) : null;
      if (!m || !(node instanceof Text)) return;
      const end = Number(m[1]), full = node.data, t0 = performance.now() + delay;
      restore.set(node, full);
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - t0) / 1100));
        node.data = t === 1 ? full : `${Math.round(end * (1 - Math.pow(1 - t, 3)))}${m[2]}`;
        if (t < 1) timers.add(requestAnimationFrame(step));
      };
      timers.add(requestAnimationFrame(step));
    };

    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        io.unobserve(e.target);
        const delay = Math.min(i, 6) * 70;
        e.target.animate(
          [{ opacity: 0, translate: "0 28px", scale: "0.98" }, { opacity: 1, translate: "0 0", scale: "1" }],
          { duration: 700, delay, easing: EASE, fill: "backwards" },
        );
        e.target.querySelectorAll(".stat-num").forEach((n) => countUp(n, delay));
      });
    });
    document.querySelectorAll("main .card, main .side-card, main .section-title, main .section-sub").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) io.observe(el);
    });
    return () => {
      io.disconnect();
      timers.forEach(cancelAnimationFrame);
      restore.forEach((text, node) => { node.data = text; });
    };
  }, [pathname]);

  return <div ref={aura} className="aura" aria-hidden="true" />;
}
