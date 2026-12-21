import { Dumbbell, Weight, HeartPulse, UserCheck, Users, GraduationCap } from 'lucide-react';
import { Reveal } from './Reveal';

const ITEMS = [
  { icon: Dumbbell, label: 'Branded Machines' },
  { icon: Weight, label: 'Free Weights' },
  { icon: HeartPulse, label: 'Cardio Zone' },
  { icon: UserCheck, label: 'Personal Coaching' },
  { icon: Users, label: 'Unisex Club' },
  { icon: GraduationCap, label: 'Student Friendly' },
];

export default function IconStrip() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center">
          <h2 className="font-display text-5xl uppercase leading-[0.95] tracking-tight sm:text-7xl">
            Our Gym
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            Branded machines, heavy free weights, and coaches who actually correct
            your form — in a welcoming unisex space, two minutes from the GBPIET
            campus gate.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3 lg:grid-cols-6">
          {ITEMS.map(({ icon: Icon, label }, i) => (
            <Reveal key={label} delay={i * 0.06} className="bg-black">
              <div className="group flex h-full flex-col items-center justify-center gap-4 px-4 py-10 text-center transition-colors duration-300 hover:bg-card">
                <Icon
                  strokeWidth={1.5}
                  size={30}
                  className="text-white transition-colors duration-300 group-hover:text-lime-electric"
                />
                <span className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 transition-colors group-hover:text-white">
                  {label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
