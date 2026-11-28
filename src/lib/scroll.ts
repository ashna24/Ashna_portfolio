import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { checkpoints } from "@/data/checkpoints";

let registered = false;
function ensure() {
  if (!registered) {
    gsap.registerPlugin(ScrollToPlugin);
    registered = true;
  }
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Smoothly scrolls to a page position. Any user scroll interrupts it. */
export function scrollToY(y: number, duration = 1.2) {
  if (reduced()) {
    window.scrollTo({ top: y, behavior: "instant" });
    return;
  }
  ensure();
  gsap.to(window, { scrollTo: { y, autoKill: true }, duration, ease: "power3.inOut", overwrite: true });
}

export function scrollToId(id: string) {
  if (id === "top") return scrollToY(0, 1);
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - (id === "tunnel" ? 0 : 64);
  const dist = Math.abs(y - window.scrollY);
  scrollToY(y, Math.min(2, Math.max(0.8, dist / 2600)));
}

/** Scrolls so the tunnel camera stops at the given checkpoint. */
export function scrollToCheckpoint(index: number) {
  const el = document.getElementById("tunnel");
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY;
  const y = top + checkpoints[index].scroll * (el.offsetHeight - window.innerHeight);
  scrollToY(y, Math.min(2.2, Math.max(0.9, Math.abs(y - window.scrollY) / 2600)));
}
