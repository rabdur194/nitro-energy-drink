import headline from '../../assets/brand/headline.svg'
import wordmark from '../../assets/brand/wordmark.svg'
import player from '../../assets/images/player.jpg'
import type { Box } from '../../layout/types'
import { Layer } from '../Layer'

type ArtworkProps = { to: Box; z: number }

export function Wordmark({ to, z }: ArtworkProps) {
  return (
    <Layer to={to} z={z}>
      <img src={wordmark} alt="Nitro" draggable={false} className="size-full" />
    </Layer>
  )
}

export function PlayerPhoto({ to, z }: ArtworkProps) {
  return (
    <Layer to={to} z={z} className="overflow-hidden rounded-3xl lg:rounded-[2.1%_/_2%]">
      <img src={player} alt="Footballer about to strike a ball" draggable={false} className="size-full object-cover" />
    </Layer>
  )
}

export function Headline({ to, z }: ArtworkProps) {
  return (
    <Layer to={to} z={z}>
      <img src={headline} alt="Since 2002 producing" draggable={false} className="size-full object-contain" />
    </Layer>
  )
}
