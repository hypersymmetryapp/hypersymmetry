// Full-screen film-grain overlay. Pure SVG noise, no image assets.
export default function Grain({ opacity = 0.18 }: { opacity?: number }) {
  return (
    <svg
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
      style={{ opacity, mixBlendMode: "overlay" }}
    >
      <filter id="hs-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#hs-grain)" />
    </svg>
  );
}
