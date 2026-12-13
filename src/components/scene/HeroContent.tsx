import { BODY_COPY, type Scene } from '../../config/content'
import type { LayerName } from '../../config/layers'
import type { SceneLayout } from '../../layout/types'
import { Layer } from '../Layer'
import { Button } from '../ui/Button'
import { SocialLinks } from '../ui/SocialLinks'

type HeroContentProps = {
  layout: SceneLayout
  onNavigate: (scene: Scene) => void
  z: (name: LayerName) => number
}

/** Intro copy, call-to-action buttons and social links. */
export function HeroContent({ layout, onNavigate, z }: HeroContentProps) {
  const go = (scene: Scene) => (event: React.MouseEvent) => {
    event.stopPropagation()
    onNavigate(scene)
  }
  const compact = layout.mode === 'compact'

  return (
    <>
      <Layer to={layout.copy} z={z('copy')}>
        <p
          className={`text-[13px] leading-normal uppercase sm:text-base ${compact ? 'text-center' : 'w-[464px] text-base!'}`}
        >
          {BODY_COPY}
        </p>
      </Layer>

      <Layer to={layout.actions} z={z('actions')}>
        <div className={`flex w-max ${compact ? 'gap-4' : 'gap-[33px]'}`}>
          <Button variant="light" className={compact ? 'w-[140px]' : 'w-[153px]'} onClick={go(2)}>
            Buy Now
          </Button>
          <Button variant="outline" className={compact ? 'w-[140px]' : 'w-[159px]'} onClick={go(1)}>
            More info
          </Button>
        </div>
      </Layer>

      <Layer to={layout.socials} z={z('socials')}>
        <SocialLinks />
      </Layer>
    </>
  )
}
