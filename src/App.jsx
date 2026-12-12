import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, MotionConfig } from 'motion/react'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'
import Can from './components/Can.jsx'
import Navbar from './components/Navbar.jsx'
import { ASSETS, FLAVOURS } from './data.js'
import { getLayout } from './layout.js'
import { SMART_ANIMATE, TransitionContext, useTransition } from './transition.js'

const STEPS = 3

const SOCIALS = [
  ['Facebook', FaFacebookF, 'https://facebook.com'],
  ['Instagram', FaInstagram, 'https://instagram.com'],
  ['X', FaXTwitter, 'https://x.com'],
  ['LinkedIn', FaLinkedinIn, 'https://linkedin.com'],
]

function useViewport() {
  const read = () => ({ w: window.innerWidth, h: window.innerHeight })
  const [size, setSize] = useState(read)
  useEffect(() => {
    const onResize = () => setSize(read())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return size
}

// Every layer is absolutely positioned and animated to its spot for the current step.
function Layer({ to, className, children }) {
  const { transition: override, ...target } = to
  const transition = useTransition(override)
  return (
    <motion.div className={`layer ${className}`} initial={false} animate={target} transition={transition}>
      {children}
    </motion.div>
  )
}

const stop = (e) => e.stopPropagation()

export default function App() {
  const { w, h } = useViewport()
  const [step, setStep] = useState(0)
  const [resizing, setResizing] = useState(false)
  const touchY = useRef(null)
  const next = useCallback(() => setStep((s) => (s + 1) % STEPS), [])
  const prev = useCallback(() => setStep((s) => (s + STEPS - 1) % STEPS), [])

  // Snap instead of animating while the window is being resized
  useEffect(() => {
    setResizing(true)
    const t = setTimeout(() => setResizing(false), 200)
    return () => clearTimeout(t)
  }, [w, h])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest('button, a')) return
      if (['ArrowRight', 'ArrowDown', 'Enter', ' '].includes(e.key)) next()
      if (['ArrowLeft', 'ArrowUp'].includes(e.key)) prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  const layout = getLayout(step, w, h)
  const compact = layout.mode === 'compact'

  const onTouchEnd = (e) => {
    const dy = touchY.current - e.changedTouches[0].clientY
    if (Math.abs(dy) > 50) (dy > 0 ? next : prev)()
  }

  return (
    <MotionConfig reducedMotion="user">
     <TransitionContext.Provider value={resizing ? { duration: 0 } : SMART_ANIMATE}>
      <main
        className={`stage ${layout.mode} ${layout.wide ? 'wide' : ''}`}
        onClick={next}
        onTouchStart={(e) => (touchY.current = e.touches[0].clientY)}
        onTouchEnd={onTouchEnd}
      >
        <Layer to={layout.wordmark} className="art">
          <img src={ASSETS.wordmark} alt="Nitro" draggable="false" />
        </Layer>
        <Layer to={layout.photo} className="photo">
          <img src={ASSETS.player} alt="Footballer about to kick a ball" draggable="false" />
        </Layer>

        {FLAVOURS.map((flavour, i) => {
          const p = layout.products[i]
          const isHero = !flavour.hue
          const { transition, opacity } = p
          return (
            <div key={flavour.id}>
              <Layer to={{ ...p.shadow, opacity, transition }} className={`shadow ${isHero ? 'glow' : ''}`} />
              {!isHero && <Can pose={p.can} hue={flavour.hue} opacity={opacity} transition={transition} />}
              <Layer to={{ ...p.info, opacity, transition }} className="product">
                <h2>
                  <img src={flavour.art} alt={flavour.name} />
                </h2>
                <p>High intensity</p>
                <strong>{flavour.price}</strong>
              </Layer>
            </div>
          )
        })}

        <Can pose={layout.can} />

        <Layer to={layout.headline} className="art">
          <img src={ASSETS.headline} alt="Since 2002 producing" draggable="false" />
        </Layer>
        <Layer to={layout.body} className="body-text">
          Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac.
        </Layer>
        <Layer to={layout.cta} className={`cta ${step === 2 ? 'off' : ''}`}>
          <button className="btn btn-light" onClick={(e) => (stop(e), setStep(2))}>
            Buy Now
          </button>
          <button className="btn btn-outline" onClick={(e) => (stop(e), setStep(1))}>
            More info
          </button>
        </Layer>
        <Layer to={layout.social} className="social">
          {SOCIALS.map(([name, Icon, href]) => (
            <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} onClick={stop}>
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
  )
}
