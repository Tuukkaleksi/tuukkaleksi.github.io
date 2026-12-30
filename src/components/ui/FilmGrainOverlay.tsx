export function FilmGrainOverlay() {
  return (
    <div
      className="film-grain pointer-events-none fixed inset-0 z-[2] opacity-[0.045] mix-blend-overlay dark:mix-blend-soft-light"
      aria-hidden
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="film-grain-noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
          </filter>
          <pattern id="grain-tile" width="160" height="160" patternUnits="userSpaceOnUse">
            <rect width="160" height="160" filter="url(#film-grain-noise)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grain-tile)" />
      </svg>
    </div>
  );
}
