import { Art } from "./Art";

/**
 * The city a reader's genres make: three layers of the owner's AI proof-of-concept art (D-24,
 * docs/07). Decorative. Capped at 1440px and centred (the layers are 1344px wide); the art's own
 * aspect sets the height, 70vh at most from 768px, 85svh below it, where the portrait set is served.
 * The back layer is multiplied into the paper; mid and front carry a paper fill inside their
 * silhouettes (transparent outside), so each hides what is behind it as it drifts.
 * ScrollStory drifts back and mid across the band's pass (data-drift-pass from 768px,
 * data-drift-pass-sm below, D-23); no JS and reduced motion keep the still composite.
 */
const layers: {
  src: string;
  mobile: string;
  drift?: string;
  driftSm?: string;
  multiply?: boolean;
}[] = [
  {
    src: "/art/poc/city-back.webp",
    mobile: "/art/poc/city-back-m.webp",
    drift: "20",
    driftSm: "12",
    multiply: true,
  },
  {
    src: "/art/poc/city-mid.webp",
    mobile: "/art/poc/city-mid-m.webp",
    drift: "8",
    driftSm: "5",
  },
  { src: "/art/poc/city-front.webp", mobile: "/art/poc/city-front-m.webp" },
];

export function CityScene() {
  return (
    <div
      aria-hidden="true"
      data-drift-root
      className="relative mx-auto aspect-[756/1344] max-h-[85svh] w-full max-w-[90rem] overflow-hidden md:aspect-[1344/756] md:max-h-[clamp(420px,70vh,640px)]"
    >
      {layers.map(({ src, mobile, drift, driftSm, multiply }) => (
        <picture key={src}>
          <source
            media="(max-width: 767.98px)"
            srcSet={mobile}
            width={756}
            height={1344}
          />
          <Art
            src={src}
            width={1344}
            height={756}
            alt=""
            data-drift-pass={drift}
            data-drift-pass-sm={driftSm}
            className={`city-layer absolute top-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 ${multiply ? "mix-blend-multiply" : ""}`}
          />
        </picture>
      ))}
    </div>
  );
}
