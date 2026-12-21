import { GYM } from '../lib/gym';

const MAP_IMAGE = '/Screenshot_(352).png';

export default function MapSnapshot() {
  return (
    <a
      href={GYM.mapsUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Open easyFit in Google Maps"
      className="group relative block h-[340px] overflow-hidden bg-black sm:h-[520px]"
    >
      <img
        src={MAP_IMAGE}
        alt="Google Maps location view for easyFit. A unisex fitness club"
        className="location-map__image h-full w-full object-cover"
      />

      <div className="location-map__vignette pointer-events-none absolute inset-0" />

      <div
        className="pointer-events-none absolute left-1/2 top-[48%] z-10 -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <span className="ef-snapshot-pin__ring ef-snapshot-pin__ring--one" />
        <span className="ef-snapshot-pin__ring ef-snapshot-pin__ring--two" />
        <span className="ef-snapshot-pin__badge">EF</span>
      </div>

      <span className="pointer-events-none absolute right-4 top-4 z-20 rounded-full border border-white/10 bg-black/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-200 backdrop-blur-md transition-colors duration-500 group-hover:border-lime-electric/50 group-hover:text-lime-electric">
        GBPIET Campus — 2 min walk
      </span>

      <span className="pointer-events-none absolute bottom-5 left-5 z-20 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/50 transition-colors duration-500 group-hover:text-white/80">
        Click to open directions →
      </span>
    </a>
  );
}
