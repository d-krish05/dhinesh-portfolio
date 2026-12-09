import { useEffect, useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import navigation from '../../data/navigation.js';
import siteConfig from '../../data/siteConfig.js';
import { selectPublished } from '../../utils/content.js';
import { scrollToId } from '../../utils/scroll.js';
import useScrolled from '../../hooks/useScrolled.js';
import ThemeToggle from '../common/ThemeToggle.jsx';

export default function Navigation({ activeId }) {
  const items = selectPublished(navigation);
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  // Close the mobile menu with Escape; close it automatically when the viewport becomes wide.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e) => e.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onChange);
    };
  }, [open]);

  const go = (e, targetId) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(targetId);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5 sm:px-4">
      <div className="relative w-full max-w-fit">
        <nav
          aria-label="Primary"
          className={`pointer-events-auto flex items-center justify-between gap-2 rounded-pill border border-line bg-surface/90 py-1.5 pl-5 pr-1.5 backdrop-blur-xl transition-shadow duration-500 md:gap-4 ${
            scrolled ? 'shadow-capsule' : 'shadow-soft'
          }`}
        >
          <a
            href="#home"
            onClick={(e) => go(e, 'home')}
            className="flex items-center gap-2 font-display text-[17px] font-bold tracking-tight"
            aria-label={`${siteConfig.brand}, back to top`}
          >
            <span aria-hidden="true" className="relative inline-block h-2.5 w-2.5 rounded-full bg-accent" />
            {siteConfig.brand}
          </a>

          <ul className="hidden items-center md:flex">
            {items.map((item) => {
              const isActive = item.targetId === activeId;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.targetId}`}
                    onClick={(e) => go(e, item.targetId)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative block rounded-pill px-3.5 py-2 text-sm font-medium transition-colors duration-300 lg:px-4 ${
                      isActive ? 'text-bg' : 'text-muted hover:text-fg'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-pill bg-fg"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-fg text-bg md:hidden"
            >
              {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open ? (
            <>
              <motion.button
                type="button"
                aria-label="Close menu"
                tabIndex={-1}
                className="pointer-events-auto fixed inset-0 -z-10 cursor-default bg-ink/20 backdrop-blur-[2px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
              />
              <motion.div
                id={menuId}
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-auto absolute left-0 right-0 top-full mt-2 origin-top rounded-blob border border-line bg-surface/95 p-3 shadow-capsule backdrop-blur-xl md:hidden"
              >
                <ul>
                  {items.map((item) => {
                    const isActive = item.targetId === activeId;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.targetId}`}
                          onClick={(e) => go(e, item.targetId)}
                          aria-current={isActive ? 'location' : undefined}
                          className={`flex items-center justify-between rounded-2xl px-4 py-3 font-display text-2xl font-bold transition-colors ${
                            isActive ? 'bg-fg text-bg' : 'text-fg hover:bg-fg/5'
                          }`}
                        >
                          {item.label}
                          {isActive ? <span aria-hidden="true" className="h-2 w-2 rounded-full bg-mint" /> : null}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            </>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
