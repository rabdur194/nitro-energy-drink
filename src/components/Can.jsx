import { motion } from "motion/react";
import { ASSETS, FLAVOURS } from "../data.js";
import { useTransition } from "../transition.js";

// The can is drawn once at the Figma size (340 x 896) and then scaled.
const W = 340;
const H = 896;
const LABEL_W = W * 4.322;

// Product row in layout.js uses label = -1.662. Hero / story cans use other values.
// Product cans are STATIC in Figma - they already contain their own lightning + logo.
// So for them we render flavour.can directly, NO spinning label wrap, NO hue tint.
const PRODUCT_LABEL = -1.662;

/**
 * Props (NEW - this is the fix):
 *   flavour: FLAVOURS[i]  -> { can, hue, ... }  - REQUIRED for product cans
 *   pose: { cx, cy, width, rotate, label } from layout.js
 *   hue: legacy fallback, only used for the spinning hero can
 *
 * Old callers that only passed hue can NOT show different cans.
 * Change them to: <Can pose={...} flavour={FLAVOURS[i]} />
 */
export default function Can({
  pose,
  flavour,
  hue,
  opacity = 1,
  transition: override,
}) {
  const transition = useTransition(override);
  // FIX 1: per-flavour can. Never hardcode ASSETS.can here.
  const canSrc = flavour?.can ?? ASSETS.can;
  const tint = flavour?.hue ?? hue;
  const isProductCan = pose?.label === PRODUCT_LABEL;

  return (
    <motion.div
      className="can"
      initial={false}
      animate={{
        x: pose.cx - W / 2,
        y: pose.cy - H / 2,
        scale: pose.width / W,
        rotate: pose.rotate,
        opacity,
      }}
      transition={transition}
      style={{ width: W, height: H }}
    >
      {/* FIX 2: mask must be THIS flavour's can, not the green one */}
      <div
        className="can-body"
        style={{
          maskImage: `url(${canSrc})`,
          WebkitMaskImage: `url(${canSrc})`,
        }}
      >
        <img
          className="can-base"
          src={canSrc}
          alt={flavour?.name ?? ""}
          draggable="false"
        />

        {/* Spinning label wrap ONLY for hero/story cans.
            Product cans already have their label baked into flavour.can -
            rendering the wrap on top is what made them black / muddy. */}
        {!isProductCan && (
          <motion.div
            className="can-wrap"
            initial={false}
            animate={{ x: pose.label * W }}
            transition={transition}
            style={{ width: LABEL_W }}
          ></motion.div>
        )}
      </div>
    </motion.div>
  );
}

// NOTE (green-only fix): no fall logic here. Other 4 cans render normally.
// Green is handled in App.jsx: product green is not rendered at step 2,
// hero green animates into its slot. Do NOT add fall={...} to all cans.
// Convenience: <ProductCans products={layout.products} /> if your App maps manually,
// otherwise in App.jsx do:
//   {layout.products.map((p, i) => (
//     <Can key={FLAVOURS[i].id} pose={p.can} flavour={FLAVOURS[i]} opacity={p.opacity} />
//   ))}
export { FLAVOURS };
