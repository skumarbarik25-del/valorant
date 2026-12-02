import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Origin', href: '#origin' },
  { label: 'Two Earths', href: '#two-earths' },
  { label: 'Agents', href: '#agents' },
  { label: 'Kingdom', href: '#kingdom' },
  { label: 'Missions', href: '#missions' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Archive', href: '#archive' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);

      const sections = NAV_ITEMS.map((item) =>
        document.querySelector(item.href)
      ).filter(Boolean) as HTMLElement[];

      const scrollPos = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPos) {
          setActiveId(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080a0d]/90 backdrop-blur-md border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)]'
          : 'bg-gradient-to-b from-[#080a0d]/90 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="group flex items-center gap-3"
        >
          <div className="flex h-9 w-9 items-center justify-center border border-[#ff4655]/60 bg-[#ff4655]/10 clip-corner-sm transition group-hover:bg-[#ff4655]/25">
            <Shield className="h-4 w-4 text-[#ff4655]" />
          </div>
          <div className="leading-none">
            <span className="block font-display text-lg font-bold tracking-[0.14em] text-white">
              VALORANT
            </span>
            <span className="block font-mono text-[10px] tracking-[0.22em] text-[#ff4655]">
              THE PROTOCOL FILES
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className={`relative px-3 py-2 font-mono text-xs uppercase tracking-[0.16em] transition ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-bar"
                    className="absolute inset-x-3 bottom-0.5 h-0.5 bg-[#ff4655]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Status Pill (Desktop) */}
        <div className="hidden lg:flex items-center gap-2 border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-zinc-300">
          <span className="h-2 w-2 rounded-full bg-[#ff4655] animate-pulse" />
          ARCHIVE ONLINE
        </div>

        {/* Custom Three-Line Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 flex-col items-end justify-center gap-1.5 rounded border border-white/15 bg-white/[0.03] px-2 lg:hidden cursor-pointer"
        >
          <span
            className={`h-0.5 bg-white transition-all duration-300 ${
              mobileOpen ? 'w-5 translate-y-2 rotate-45 bg-[#ff4655]' : 'w-5'
            }`}
          />
          <span
            className={`h-0.5 bg-[#ff4655] transition-all duration-300 ${
              mobileOpen ? 'w-0 opacity-0' : 'w-3.5'
            }`}
          />
          <span
            className={`h-0.5 bg-white transition-all duration-300 ${
              mobileOpen ? 'w-5 -translate-y-2 -rotate-45 bg-[#ff4655]' : 'w-4'
            }`}
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-white/10 bg-[#0b0e13]/95 backdrop-blur-lg lg:hidden"
            aria-label="Mobile Navigation"
          >
            <div className="flex flex-col space-y-1 px-4 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className={`flex items-center justify-between border-l-2 px-3 py-2.5 font-mono text-xs uppercase tracking-[0.18em] transition ${
                      isActive
                        ? 'border-[#ff4655] bg-[#ff4655]/10 text-white'
                        : 'border-transparent text-zinc-400 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-zinc-500">↗</span>
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
