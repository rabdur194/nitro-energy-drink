import { useState } from 'react'
import logo from '../../assets/brand/logo.svg'
import { NAV_LINKS, type Scene } from '../../config/content'
import { Button } from '../ui/Button'

type NavbarProps = {
  compact: boolean
  onNavigate: (scene: Scene) => void
}

export function Navbar({ compact, onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false)

  const go = (scene: Scene) => {
    onNavigate(scene)
    setOpen(false)
  }

  const logoButton = (
    <button type="button" onClick={() => go(0)} aria-label="Nitro home">
      <img src={logo} alt="Nitro" width={72} height={17} />
    </button>
  )

  const links = NAV_LINKS.map(({ label, scene }) => (
    <li key={label}>
      <button type="button" onClick={() => go(scene)} className="w-full text-base leading-6 transition hover:text-nitro">
        {label}
      </button>
    </li>
  ))

  return (
    <header className="cursor-default" onClick={(event) => event.stopPropagation()}>
      {compact ? (
        <nav aria-label="Main">
          <div className="flex h-16 items-center gap-3 px-4">
            <div className="mr-auto flex">{logoButton}</div>
            <Button variant="accent" className="h-9! w-24 text-sm!" onClick={() => go(2)}>
              Buy Now
            </Button>
            <button
              type="button"
              className="grid size-10 place-items-center"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label="Menu"
            >
              <svg viewBox="0 0 24 24" className="size-6 stroke-white stroke-2" aria-hidden>
                <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
              </svg>
            </button>
          </div>
          {open && <ul className="border-y border-white/10 bg-black/95 py-2 text-center *:py-2.5">{links}</ul>}
        </nav>
      ) : (
        <nav aria-label="Main" className="relative h-11 w-[1745px]">
          <div className="absolute top-4 left-0 flex">{logoButton}</div>
          <ul className="absolute top-2.5 left-[408px] flex w-[848px] justify-between">{links}</ul>
          <Button variant="accent" className="absolute top-0 right-0 w-[153px]" onClick={() => go(2)}>
            Buy Now
          </Button>
        </nav>
      )}
    </header>
  )
}
