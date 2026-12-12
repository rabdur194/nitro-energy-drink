import { useCallback, useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "motion/react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import Can from "./components/Can.jsx";
import Navbar from "./components/Navbar.jsx";
import { ASSETS, FLAVOURS } from "./data.js";
import { getLayout } from "./layout.js";
import {
  SMART_ANIMATE,
  TransitionContext,
  useTransition,
} from "./transition.js";

const STEPS = 3;

const SOCIALS = [
  ["Facebook", FaFacebookF, "https://facebook.com"],
  ["Instagram", FaInstagram, "https://instagram.com"],
  ["X", FaXTwitter, "https://x.com"],
  ["LinkedIn", FaLinkedinIn, "https://linkedin.com"],
];

function useViewport() {
  const read = () => ({ w: window.innerWidth, h: window.innerHeight });
  const [size, setSize] = useState(read);
  useEffect(() => {
    const onResize = () => setSize(read());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return size;
}

// Every layer is absolutely positioned and animated to its spot for the current step.
function Layer({ to, className, children }) {
  const { transition: override, ...target } = to;
  const transition = useTransition(override);
  return (
    <motion.div
      className={`layer ${className}`}
      initial={false}
      animate={target}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}

const stop = (e) => e.stopPropagation();

export default function App() {
  const { w, h } = useViewport();
  const [step, setStep] = useState(0);
  const [resizing, setResizing] = useState(false);
  // GREEN-ONLY: frame 3 starts with centre slot EMPTY. Set true ~when hero lands.
  const [greenLanded, setGreenLanded] = useState(false);
  useEffect(() => {
    if (step !== 2) {
      setGreenLanded(false);
      return;
    }
    setGreenLanded(false); // empty slot at start of frame 3
    const t = setTimeout(() => setGreenLanded(true), 950); // hero has landed
    return () => clearTimeout(t);
  }, [step]);
  const touchY = useRef(null);
  const next = useCallback(() => setStep((s) => (s + 1) % STEPS), []);
  const prev = useCallback(() => setStep((s) => (s + STEPS - 1) % STEPS), []);

  // Snap instead of animating while the window is being resized
  useEffect(() => {
    setResizing(true);
    const t = setTimeout(() => setResizing(false), 200);
    return () => clearTimeout(t);
  }, [w, h]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest("button, a")) return;
      if (["ArrowRight", "ArrowDown", "Enter", " "].includes(e.key)) next();
      if (["ArrowLeft", "ArrowUp"].includes(e.key)) prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const layout = getLayout(step, w, h);
  const compact = layout.mode === "compact";

  const onTouchEnd = (e) => {
    const dy = touchY.current - e.changedTouches[0].clientY;
    if (Math.abs(dy) > 50) (dy > 0 ? next : prev)();
  };

  return (
    <MotionConfig reducedMotion="user">
      <TransitionContext.Provider
        value={resizing ? { duration: 0 } : SMART_ANIMATE}
      >
        <main
          className={`stage ${layout.mode} ${layout.wide ? "wide" : ""}`}
          onClick={next}
          onTouchStart={(e) => (touchY.current = e.touches[0].clientY)}
          onTouchEnd={onTouchEnd}
        >
          <Layer to={layout.wordmark} className="art">
            <img src={ASSETS.wordmark} alt="Nitro" draggable="false" />
          </Layer>
          <Layer to={layout.photo} className="photo">
            <img
              src={ASSETS.player}
              alt="Footballer about to kick a ball"
              draggable="false"
            />
          </Layer>

          {FLAVOURS.map((flavour, i) => {
            const p = layout.products[i];
            // FIX: green is the hero flavour (id === 'green'), NOT "no hue".
            // Old code: isHero = !flavour.hue, then {!isHero && <Can/>} skipped
            // the green product can entirely, and the other 4 got hue-only.
            const isHero = flavour.id === "green";
            const { transition, opacity } = p;
            return (
              <div key={flavour.id}>
                <Layer
                  to={{
                    ...p.shadow,
                    opacity:
                      isHero && step === 2 ? (greenLanded ? 1 : 0) : opacity,
                    transition,
                  }}
                  className={`shadow ${isHero ? "glow" : ""}`}
                />
                {/* GREEN-ONLY FIX:
                  - i !== 2 (ENG/RED/SKY/BLUE): render normally, already sitting - UNCHANGED.
                  - i === 2 (GREEN): do NOT render the product can at step 2.
                    layout.can (hero) IS the green can - it animates from frame 2
                    pose into this exact slot and lands there. Rendering both
                    = green sitting early behind the hero (your screenshot).
                  At step 0/1 the product green is opacity 0 / off-screen anyway,
                  so hiding it at step 2 loses nothing. */}
                {!(isHero && step === 2) && (
                  <Can
                    pose={p.can}
                    flavour={flavour}
                    opacity={opacity}
                    transition={transition}
                  />
                )}
                <Layer
                  to={{
                    ...p.info,
                    opacity:
                      isHero && step === 2 ? (greenLanded ? 1 : 0) : opacity,
                    transition,
                  }}
                  className="product"
                >
                  <h2>
                    <img src={flavour.art} alt={flavour.name} />
                  </h2>
                  <p>High intensity</p>
                  <strong>{flavour.price}</strong>
                </Layer>
              </div>
            );
          })}

          {/* GREEN HERO = the green product can.
            Frame 1 pose: big, tilted, centre. Frame 2 pose: 256px, upright, centre slot.
            Motion animates between them - that IS the "falls / flies in and sits" animation.
            Do NOT hide it at step 2, do NOT add a second green product can. */}
          <Can pose={layout.can} flavour={FLAVOURS[2]} />

          <Layer to={layout.headline} className="art">
            <img
              src={ASSETS.headline}
              alt="Since 2002 producing"
              draggable="false"
            />
          </Layer>
          <Layer to={layout.body} className="body-text">
            Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac.
          </Layer>
          <Layer to={layout.cta} className={`cta ${step === 2 ? "off" : ""}`}>
            <button
              className="btn btn-light"
              onClick={(e) => (stop(e), setStep(2))}
            >
              Buy Now
            </button>
            <button
              className="btn btn-outline"
              onClick={(e) => (stop(e), setStep(1))}
            >
              More info
            </button>
          </Layer>
          <Layer to={layout.social} className="social">
            {SOCIALS.map(([name, Icon, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                onClick={stop}
              >
                <Icon />
              </a>
            ))}
          </Layer>

          <Layer to={layout.nav} className="nav-layer">
            <Navbar compact={compact} onGo={setStep} />
          </Layer>
        </main>
      </TransitionContext.Provider>
    </MotionConfig>
  );
}
