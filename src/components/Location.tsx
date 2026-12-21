import { Clock, MapPin, Phone } from 'lucide-react';
import { Reveal } from './Reveal';
import MapSnapshot from './MapSnapshot';
import { GYM } from '../lib/gym';

export default function Location() {
  return (
    <section id="location" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-5xl uppercase leading-[0.95] tracking-tight sm:text-7xl">
            Find us in Ghurdauri
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <Reveal className="flex flex-col justify-center">
            <div className="flex items-start gap-4">
              <MapPin size={20} className="mt-1 shrink-0 text-lime-electric" strokeWidth={1.5} />
              <p className="max-w-sm text-sm leading-relaxed text-neutral-300 sm:text-base">
                {GYM.address}
              </p>
            </div>

            <div className="mt-8 flex items-start gap-4">
              <Clock size={20} className="mt-1 shrink-0 text-lime-electric" strokeWidth={1.5} />
              <div className="text-sm text-neutral-300 sm:text-base">
                <p className="font-semibold text-white">Mon – Sat</p>
                <p className="mt-1">Morning: 6:00 – 9:30 AM</p>
                <p>Evening: 4:00 – 8:00 PM</p>
                <p className="mt-2 text-neutral-500">Sunday: Closed</p>
              </div>
            </div>

            <div className="mt-8 flex items-start gap-4">
              <Phone size={20} className="mt-1 shrink-0 text-lime-electric" strokeWidth={1.5} />
              <a
                href={`tel:+${GYM.phoneRaw}`}
                className="text-sm text-neutral-300 transition-colors hover:text-white sm:text-base"
              >
                {GYM.phoneDisplay}
              </a>
            </div>

            <a
              href={GYM.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-200 hover:border-white"
            >
              Open in Google Maps →
            </a>
          </Reveal>

          <Reveal delay={0.12} scale>
            <MapSnapshot />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
