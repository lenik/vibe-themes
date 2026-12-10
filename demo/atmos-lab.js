/**
 * Minimal GSAP ScrollTrigger lab.
 *
 * Wrong: pin the ~50vh gallery alone → coral/teal keep scrolling in the gaps
 *         (“background moves”).
 *
 * Right: pin a WRAPPER that contains context A + gallery + context B.
 *         Trigger/start off the gallery center. Scrub only the inner shift.
 *         While active, A / gallery / B tops stay Δ 0; only shift.y changes.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const pin = document.querySelector("[data-lab-pin]");
const gallery = document.querySelector("[data-lab-gallery]");
const shift = document.querySelector("[data-lab-shift]");
const blockA = document.querySelector("[data-lab-a]");
const blockB = document.querySelector("[data-lab-b]");
const hud = document.getElementById("lab-hud");

function overflowPx() {
  const viewport = shift.parentElement;
  return Math.max(0, shift.scrollHeight - viewport.clientHeight);
}

function paintHud(extra = {}) {
  const a = blockA.getBoundingClientRect();
  const b = blockB.getBoundingClientRect();
  const g = gallery.getBoundingClientRect();
  const passClass = extra.pass?.startsWith("OK") ? "ok" : extra.pass?.startsWith("FAIL") ? "fail" : "";
  hud.innerHTML = [
    `<div><strong>pattern</strong> pin(wrapper) · trigger(gallery center)</div>`,
    `<div>locked: ${gallery.classList.contains("is-locked")}</div>`,
    `<div>progress: ${extra.progress ?? "—"}</div>`,
    `<div>shift y: ${extra.shiftY ?? "—"}</div>`,
    `<div>A top: ${Math.round(a.top)} <em>${extra.aDelta != null ? `Δ ${extra.aDelta}` : ""}</em></div>`,
    `<div>gallery top: ${Math.round(g.top)} <em>${extra.gDelta != null ? `Δ ${extra.gDelta}` : ""}</em></div>`,
    `<div>B top: ${Math.round(b.top)} <em>${extra.bDelta != null ? `Δ ${extra.bDelta}` : ""}</em></div>`,
    `<div class="${passClass}">pass: ${extra.pass ?? "scroll to mid-gallery"}</div>`,
  ].join("");
}

let sampleA = null;
let sampleG = null;
let sampleB = null;

function wire() {
  ScrollTrigger.getAll().forEach((t) => t.kill());
  gsap.set(shift, { y: 0 });
  gallery.classList.remove("is-locked");
  sampleA = sampleG = sampleB = null;

  const overflow = overflowPx();
  if (overflow <= 1) {
    paintHud({ pass: "no overflow — add cards" });
    return;
  }

  gsap.fromTo(
    shift,
    { y: 0 },
    {
      y: -overflow,
      ease: "none",
      scrollTrigger: {
        // Timing from the short gallery…
        trigger: gallery,
        // …but pin the WRAPPER that holds real surrounding context.
        pin,
        pinSpacing: true,
        scrub: true,
        anticipatePin: 1,
        start: "center center",
        end: `+=${overflow}`,
        onToggle(self) {
          gallery.classList.toggle("is-locked", self.isActive);
          if (self.isActive) {
            sampleA = Math.round(blockA.getBoundingClientRect().top);
            sampleG = Math.round(gallery.getBoundingClientRect().top);
            sampleB = Math.round(blockB.getBoundingClientRect().top);
          } else {
            sampleA = sampleG = sampleB = null;
          }
        },
        onUpdate(self) {
          const aTop = Math.round(blockA.getBoundingClientRect().top);
          const gTop = Math.round(gallery.getBoundingClientRect().top);
          const bTop = Math.round(blockB.getBoundingClientRect().top);
          const aDelta = sampleA == null ? null : aTop - sampleA;
          const gDelta = sampleG == null ? null : gTop - sampleG;
          const bDelta = sampleB == null ? null : bTop - sampleB;
          const matrix = getComputedStyle(shift).transform;
          const shiftY =
            matrix && matrix !== "none" ? Math.round(new DOMMatrixReadOnly(matrix).m42) : 0;

          let pass = "idle";
          if (self.isActive) {
            const frozen = aDelta === 0 && gDelta === 0 && bDelta === 0;
            const moving = Math.abs(shiftY) > 0 || self.progress > 0.02;
            if (frozen && (moving || self.progress === 0)) {
              pass =
                self.progress > 0.02
                  ? "OK — context frozen, inner scrubbing"
                  : "OK — context frozen";
            } else if (!frozen) {
              pass = "FAIL — context still moving";
            } else {
              pass = "OK — context frozen";
            }
          }

          paintHud({
            progress: self.progress.toFixed(3),
            shiftY,
            aDelta,
            gDelta,
            bDelta,
            pass,
          });
        },
      },
    },
  );

  ScrollTrigger.refresh();
  paintHud();
}

wire();
window.addEventListener("resize", () => {
  clearTimeout(window.__labResize);
  window.__labResize = setTimeout(wire, 120);
});
