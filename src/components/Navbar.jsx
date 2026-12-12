import { useState } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'
import { ASSETS, NAV } from '../data.js'

export default function Navbar({ compact, onGo }) {
  const [open, setOpen] = useState(false)
  const go = (step) => {
    onGo(step)
    setOpen(false)
  }

  return (
    <header className="navbar" onClick={(e) => e.stopPropagation()}>
      <button className="logo" onClick={() => go(0)} aria-label="Nitro home">
        <img src={ASSETS.logo} alt="Nitro" />
      </button>
      {compact && (
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          {open ? <HiX /> : <HiMenu />}
        </button>
      )}
      {(!compact || open) && (
        <nav>
          {NAV.map((item) => (
            <button key={item.label} onClick={() => go(item.step)}>
              {item.label}
            </button>
          ))}
        </nav>
      )}
      <button className="btn btn-accent" onClick={() => go(2)}>
        Buy Now
      </button>
    </header>
  )
}
