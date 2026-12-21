import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal } from './Reveal';

const FAQS = [
  {
    q: 'How do I join easyFit?',
    a: 'Walk in during any batch, or message us on WhatsApp at +91 97593 46454 to book a free trial session first. Pick a plan at the desk, and you can start training the same day.',
  },
  {
    q: 'What are the morning and evening timings?',
    a: 'Monday to Saturday we run two batches — Morning 6:00 to 9:30 AM and Evening 4:00 to 8:00 PM. The gym stays closed on Sunday so your body can recover.',
  },
  {
    q: 'Do GBPIET students get discounts?',
    a: 'Yes. Show your GBPIET college ID at the desk and ask for the Student Pass — it comes with a special rate and batches timed around lectures.',
  },
  {
    q: 'When is the gym least crowded?',
    a: 'Mid-morning right after the morning batch winds down (around 8:30–9:30 AM) and the first hour of the evening batch (4:00–5:00 PM) are the quietest windows.',
  },
  {
    q: 'What equipment & coaching are included?',
    a: 'Branded resistance machines, a full free-weight zone with racks and dumbbells up to 50kg, cardio machines, and a functional area. Floor trainers are always on hand to correct form, and 1-on-1 personal coaching is available.',
  },
];

function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-white/10">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-6 py-6 text-left"
        aria-expanded={open}
      >
        <span className="text-base font-semibold text-white sm:text-lg">{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime-electric text-black"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M7 1v12M1 7h12" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-3xl pb-6 text-sm leading-relaxed text-neutral-400">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal className="text-center">
          <h2 className="font-display text-5xl uppercase leading-[0.95] tracking-tight sm:text-7xl">
            Got questions?
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 border-t border-white/10">
            {FAQS.map((f, i) => (
              <Item
                key={f.q}
                {...f}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
