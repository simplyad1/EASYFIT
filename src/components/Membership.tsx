import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Reveal } from './Reveal';
import { GYM, whatsappUrl } from '../lib/gym';

type Plan = {
  name: string;
  price?: string;
  note: string;
  popular?: boolean;
  message: string;
};

const PLANS: Plan[] = [
  {
    name: 'Free Trial Pass',
    note: 'Book a session via WhatsApp — no commitment.',
    message: 'Hi easyFit! I would like to book a free trial session.',
  },
  {
    name: 'Month-to-Month',
    price: '₹999 /mo',
    note: 'Flexible access, pause anytime.',
    message: 'Hi easyFit! I am interested in the Month-to-Month plan (₹999/mo).',
  },
  {
    name: '3 Months — Best Value',
    price: '₹799 /mo',
    note: 'Most popular — lock the lower rate.',
    popular: true,
    message: 'Hi easyFit! I am interested in the 3 Months plan (₹799/mo).',
  },
  {
    name: 'GBPIET Student Pass',
    price: 'College ID special',
    note: 'Show your GBPIET ID at the desk.',
    message: 'Hi easyFit! I am a GBPIET student and want details about the Student Pass.',
  },
];

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  return (
    <Reveal delay={index * 0.08} scale className="h-full">
      <a
        href={whatsappUrl(plan.message)}
        target="_blank"
        rel="noreferrer"
        className={`group relative flex h-full flex-col rounded-xl bg-white p-7 text-black shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1.5 ${
          plan.popular ? 'border-t-4 border-lime-electric' : ''
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl uppercase leading-tight tracking-wide">
            {plan.name}
          </h3>
          <ArrowUpRight
            size={20}
            className="shrink-0 text-neutral-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-black"
          />
        </div>
        {plan.price && (
          <p className="mt-4 text-3xl font-bold tracking-tight">{plan.price}</p>
        )}
        <p className="mt-3 text-xs leading-relaxed text-neutral-500 sm:text-sm">{plan.note}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[11px] font-bold uppercase tracking-widest">
          <MessageCircle size={14} />
          Chat on WhatsApp
        </span>
      </a>
    </Reveal>
  );
}

export default function Membership() {
  return (
    <section id="membership" className="relative pb-28 pt-24 sm:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2 className="select-none text-center font-display text-[16.5vw] uppercase leading-none tracking-tight text-backdropgray sm:text-[10rem]">
            Become a Member
          </h2>
        </Reveal>

        <div className="-mt-6 grid grid-cols-1 gap-5 sm:-mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p, i) => (
            <PlanCard key={p.name} plan={p} index={i} />
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-10 text-center text-xs uppercase tracking-widest text-neutral-500">
            Prices are indicative — message {GYM.phoneDisplay} for the latest rates
          </p>
        </Reveal>
      </div>
    </section>
  );
}
