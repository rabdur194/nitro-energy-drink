import baseCenter from '../../assets/shadows/base-center.svg'
import baseMid from '../../assets/shadows/base-mid.svg'
import baseSide from '../../assets/shadows/base-side.svg'
import { FLAVOURS, type Flavour } from '../../config/content'
import type { LayerName } from '../../config/layers'
import type { Product, SceneLayout } from '../../layout/types'
import { Can } from '../can/Can'
import { Layer } from '../Layer'

// The ellipse under each can. The centre one has a yellow glow that spills outside its box.
const BASES: Record<Flavour['id'], { src: string; inset: string }> = {
  eng: { src: baseSide, inset: 'inset-0 size-full' },
  red: { src: baseMid, inset: 'inset-0 size-full' },
  green: { src: baseCenter, inset: 'top-[-65%] left-[-11.3%] h-[250%] w-[122.6%]' },
  sky: { src: baseMid, inset: 'inset-0 size-full' },
  blue: { src: baseSide, inset: 'inset-0 size-full' },
}

type ProductItemProps = {
  flavour: Flavour
  product: Product
  z: (name: LayerName) => number
}

function ProductItem({ flavour, product, z }: ProductItemProps) {
  const { base, info, can, opacity, jump } = product
  const art = BASES[flavour.id]
  const compact = info.width !== 168
  // In Figma the centre ellipse sits under the hero can, everything else sits on top
  const baseZ = z(flavour.hue ? 'products' : 'centerBase')

  return (
    <>
      <Layer to={{ ...base, opacity, jump }} z={baseZ} className="pointer-events-none">
        <img src={art.src} alt="" className={`absolute max-w-none ${art.inset}`} />
      </Layer>

      {/* The centre can is the hero can, which flies into this spot */}
      {flavour.hue && <Can pose={can} hue={flavour.hue} opacity={opacity} jump={jump} z={z('products')} />}

      <Layer to={{ ...info, opacity, jump }} z={z('products')} className="pointer-events-none">
        <article className="flex w-full flex-col items-center text-center">
          <h2 className="flex h-5 w-full justify-center lg:h-9 lg:items-center">
            <img src={flavour.nameArt} alt={flavour.name} className={compact ? 'h-[11px] max-w-full self-center sm:h-3.5' : 'h-[17px]'} />
          </h2>
          <p className="mt-px text-[11px] leading-normal whitespace-nowrap text-white/60 sm:text-sm lg:text-[17px]">
            High intensity
          </p>
          <p className="text-[15px] leading-normal font-extrabold sm:text-lg lg:mt-[3px] lg:text-2xl">{flavour.price}</p>
        </article>
      </Layer>
    </>
  )
}

type ProductsProps = Pick<SceneLayout, 'products'> & Pick<ProductItemProps, 'z'>

export function Products({ products, z }: ProductsProps) {
  return FLAVOURS.map((flavour, i) => <ProductItem key={flavour.id} flavour={flavour} product={products[i]} z={z} />)
}
