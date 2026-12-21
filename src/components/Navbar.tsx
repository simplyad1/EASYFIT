import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const LINKS = ['Amenities', 'Gallery', 'Membership', 'Trainers', 'Location', 'FAQ'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 bg-black/90 backdrop-blur-md transition-colors duration-300 ${
        scrolled ? 'border-b border-white/10' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="leading-none">
          <span className="font-display text-xl tracking-[0.35em] uppercase">EasyFit</span>
          <span className="block pt-1 text-[10px] font-medium uppercase tracking-[0.45em] text-neutral-500">
            Ghurdauri
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-[13px] font-medium uppercase tracking-widest text-neutral-400 transition-colors hover:text-white"
            >
              {l}
            </a>
          ))}
        </nav>

        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-white ring-1 ring-white/15 transition-colors hover:ring-white/40 lg:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-black/95 px-6 py-4 lg:hidden">
          {LINKS.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm font-medium uppercase tracking-widest text-neutral-300 transition-colors hover:text-white"
            >
              {l}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
