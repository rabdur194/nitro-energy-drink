import { useEffect, useState } from 'react'

const read = () => ({ width: window.innerWidth, height: window.innerHeight })

/** Window size, plus a flag that is true while it is being resized. */
export function useViewport() {
  const [size, setSize] = useState(read)
  const [resizing, setResizing] = useState(false)

  useEffect(() => {
    let timer = 0
    const onResize = () => {
      setSize(read())
      setResizing(true)
      window.clearTimeout(timer)
      timer = window.setTimeout(() => setResizing(false), 200)
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      window.clearTimeout(timer)
    }
  }, [])

  return { ...size, resizing }
}
