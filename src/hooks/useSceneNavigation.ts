import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react'
import { SCENE_COUNT, type Scene } from '../config/content'
import { SMART_ANIMATE } from '../config/motion'

const SWIPE_DISTANCE = 50

/** Current scene, changed by click, keyboard, mouse wheel or swipe. */
export function useSceneNavigation() {
  const [{ scene, previousScene }, setState] = useState<{ scene: Scene; previousScene: Scene }>({
    scene: 0,
    previousScene: 0,
  })
  const touchStart = useRef({ x: 0, y: 0 })

  const goTo = useCallback((getNext: (current: Scene) => Scene) => {
    setState((state) => {
      const next = getNext(state.scene)
      return next === state.scene ? state : { scene: next, previousScene: state.scene }
    })
  }, [])

  const setScene = useCallback((next: Scene) => goTo(() => next), [goTo])

  const step = useCallback(
    (direction: 1 | -1) => goTo((current) => ((current + direction + SCENE_COUNT) % SCENE_COUNT) as Scene),
    [goTo],
  )

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      // Let focused buttons and links handle their own keys
      if ((event.target as HTMLElement).closest('button, a')) return
      if (['ArrowRight', 'ArrowDown', 'PageDown', 'Enter', ' '].includes(event.key)) step(1)
      if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(event.key)) step(-1)
    }

    let lockedUntil = 0
    const onWheel = (event: WheelEvent) => {
      // One scene per scroll gesture
      const now = performance.now()
      if (Math.abs(event.deltaY) < 20 || now < lockedUntil) return
      lockedUntil = now + SMART_ANIMATE.duration * 1000
      step(event.deltaY > 0 ? 1 : -1)
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('wheel', onWheel, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('wheel', onWheel)
    }
  }, [step])

  const swipeHandlers = {
    onTouchStart: (event: TouchEvent) => {
      touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }
    },
    onTouchEnd: (event: TouchEvent) => {
      const dx = touchStart.current.x - event.changedTouches[0].clientX
      const dy = touchStart.current.y - event.changedTouches[0].clientY
      const distance = Math.abs(dx) > Math.abs(dy) ? dx : dy
      if (Math.abs(distance) > SWIPE_DISTANCE) step(distance > 0 ? 1 : -1)
    },
  }

  return { scene, previousScene, setScene, next: () => step(1), swipeHandlers }
}
