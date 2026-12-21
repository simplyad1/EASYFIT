import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { GYM, getOpenStatus, IMG, type OpenStatus } from '../lib/gym';

export function StatusBadge({ status }: { status: OpenStatus }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-card px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-neutral-300">
      <span className="relative flex h-2 w-2">
        {status.open && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-electric opacity-60" />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            status.open ? 'bg-lime-electric' : 'bg-neutral-500'
          }`}
        />
      </span>
      {status.label}
    </span>
  );
}

function RatingBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-card px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-neutral-300">
      <Star size={12} className="fill-lime-electric text-lime-electric" />
      {GYM.rating} ({GYM.reviews} Reviews)
    </span>
  );
}

export default function Hero({ status }: { status: OpenStatus }) {
  return (
    <section id="top" className="relative pt-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center gap-3"
        >
          <StatusBadge status={status} />
          <RatingBadge />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display uppercase leading-[0.95] tracking-tight text-[15vw] sm:text-7xl lg:text-8xl"
        >
          Your new home gym
          <br />
          in Ghurdauri.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg"
        >
          Branded machines, serious iron, and campus energy — just off Engineering
          College Road.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <a
            href="#membership"
            className="rounded-full bg-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-black transition-transform duration-200 hover:-translate-y-0.5"
          >
            Become a Member
          </a>
          <a
            href="#membership"
            className="rounded-full border border-white/25 px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors duration-200 hover:border-white"
          >
            Explore Plans
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-14 overflow-hidden rounded-2xl border border-white/10"
        >
          <img
            src={IMG.hero}
            alt="easyFit gym floor"
            className="h-[42vh] min-h-[280px] w-full object-cover sm:h-[62vh]"
            loading="eager"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
