import { Art } from "./Art";

/**
 * The city a reader's genres make: three layers of the owner's AI proof-of-concept art (D-24,
 * docs/07), multiplied into the paper. Decorative. Capped at 1440px and centred (the layers are
 * 1344px wide); the art's own aspect sets the height on phones, 70vh at most from 768px.
 * From 768px ScrollStory drifts the back and mid layers across the band's pass (data-drift-pass, D-23);
 * no JS, reduced motion and phones keep the still composite.
 * Round 2: give a layer `mobile` (a portrait file) and it is served under 768px through <picture>.
 */
const layers: { src: string; drift?: string; mobile?: string }[] = [
  { src: "/art/poc/city-back.webp", drift: "20" },
  { src: "/art/poc/city-mid.webp", drift: "8" },
  { src: "/art/poc/city-front.webp" },
];

export function CityScene() {
  return (
    <div
      aria-hidden="true"
      data-drift-root
      className="relative mx-auto aspect-[1344/756] w-full max-w-[90rem] overflow-hidden md:max-h-[clamp(420px,70vh,640px)]"
    >
      {layers.map(({ src, drift, mobile }) => {
        const img = (
          <Art
            src={src}
            width={1344}
            height={756}
            alt=""
            data-drift-pass={drift}
            className="city-layer absolute top-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 mix-blend-multiply"
          />
        );
        return mobile ? (
          <picture key={src}>
            <source media="(max-width: 767.98px)" srcSet={mobile} />
            {img}
          </picture>
        ) : (
          <span key={src}>{img}</span>
        );
      })}
    </div>
  );
}
