import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function FloatingCTA({ visible }: { visible: boolean }) {
  return (
    <motion.a
      href="#membership"
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 24, pointerEvents: visible ? 'auto' : 'none' }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-16 right-5 z-50 rounded-full bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-black ring-1 ring-white ring-offset-4 ring-offset-black transition-transform duration-200 hover:scale-105 sm:bottom-20 sm:right-8"
    >
      Become a Member
    </motion.a>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 sm:px-8 lg:flex-row">
        <div className="text-center lg:text-left">
          <p className="font-display text-xl uppercase tracking-[0.35em]">EasyFit</p>
          <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.45em] text-neutral-500">
            A unisex fitness club · Ghurdauri
          </p>
        </div>

        <p className="max-w-xs text-center text-xs leading-relaxed text-neutral-500 lg:text-left">
          Engineering College Road, Ghurdauri, Kotnal Gaon, Uttarakhand 246194
        </p>

        <a
          href="#top"
          aria-label="Back to top"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-lime-electric hover:text-lime-electric"
        >
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
