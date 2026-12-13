import { MotionConfig, useReducedMotion } from 'motion/react'
import { Can } from './components/can/Can'
import { Layer } from './components/Layer'
import { Navbar } from './components/navigation/Navbar'
import { Headline, PlayerPhoto, Wordmark } from './components/scene/Artwork'
import { HeroContent } from './components/scene/HeroContent'
import { Products } from './components/scene/Products'
import { STACKING, type LayerName } from './config/layers'
import { INSTANT, SMART_ANIMATE } from './config/motion'
import { useSceneNavigation } from './hooks/useSceneNavigation'
import { TimingContext } from './hooks/useTiming'
import { useViewport } from './hooks/useViewport'
import { getSceneLayout } from './layout'

// Soft spotlight behind everything, matching the Figma radial gradient
const SPOTLIGHT = 'bg-[radial-gradient(54.5%_54.5%_at_50%_46.5%,#272727,#141414_50%,#0a0a0a_75%,#000)]'

export default function App() {
  const { width, height, resizing } = useViewport()
  const { scene, previousScene, setScene, next, swipeHandlers } = useSceneNavigation()
  const reducedMotion = useReducedMotion()
  const layout = getSceneLayout(scene, previousScene, width, height)
  const compact = layout.mode === 'compact'
  const z = (name: LayerName) => STACKING[scene].indexOf(name) + 1

  return (
    <MotionConfig reducedMotion="never">
      <TimingContext.Provider value={resizing || reducedMotion ? INSTANT : SMART_ANIMATE}>
        <main
          className="relative size-full cursor-pointer touch-none overflow-hidden select-none"
          onClick={next}
          {...swipeHandlers}
        >
          <h1 className="sr-only">Nitro Energy Drink</h1>

          <div
            className={`absolute isolate overflow-hidden ${SPOTLIGHT}`}
            style={{ left: layout.frame.x, top: layout.frame.y, width: layout.frame.width, height: layout.frame.height }}
          >
            <Wordmark to={layout.wordmark} z={z('wordmark')} />
            <PlayerPhoto to={layout.photo} z={z('photo')} />
            <Products products={layout.products} z={z} />
            <Can pose={layout.heroCan} shadow="hero" z={z('can')} />
            <HeroContent layout={layout} onNavigate={setScene} z={z} />
            {/* On small screens the menu must always stay on top */}
            <Layer to={layout.nav} z={compact ? 20 : z('nav')}>
              <Navbar compact={compact} onNavigate={setScene} />
            </Layer>
            <Headline to={layout.headline} z={z('headline')} />
          </div>
        </main>
      </TimingContext.Provider>
    </MotionConfig>
  )
}
