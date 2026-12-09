import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import Container from '../../components/common/Container.jsx';
import footer from '../../data/footer.js';
import navigation from '../../data/navigation.js';
import profile from '../../data/profile.js';
import siteConfig from '../../data/siteConfig.js';
import socialLinks from '../../data/socialLinks.js';
import { hasValue, selectPublished } from '../../utils/content.js';
import { scrollToId } from '../../utils/scroll.js';
import { socialIcons } from '../../utils/socialIcons.js';

// Three typographic voices, echoing the interests in the Creative Corner.
const VOICES = ['font-extrabold', 'serif-italic font-normal text-accent', 'font-extrabold text-outline'];

const linkClass =
  'group inline-flex items-center gap-2 font-display text-xl font-medium transition-colors duration-300 hover:text-accent';

export default function Footer() {
  const year = new Date().getFullYear();
  const navItems = selectPublished(navigation);
  const socials = selectPublished(socialLinks).filter((s) => hasValue(s.url));

  return (
    <footer className="tone-ink relative overflow-hidden">
      <Container className="relative pb-8 pt-20 sm:pt-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-display text-[clamp(2rem,5.2vw,4.25rem)] leading-[1.05] tracking-tight">
              {footer.statementLines.map((line, i) => (
                <span key={line} className={`block ${VOICES[i % VOICES.length]}`}>{line}</span>
              ))}
            </p>
            {/* decorative arch and orbit, echoing the hero */}
            <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" focusable="false" className="mt-10 w-36 text-fg sm:w-44">
              <path d="M30 200V110a70 70 0 0 1 140 0v90Z" stroke="rgb(var(--c-accent))" strokeWidth="1.5" strokeDasharray="3 7" />
              <g className="anim-spin" style={{ transformOrigin: '100px 110px' }}>
                <circle cx="100" cy="110" r="52" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="2 8" />
                <circle cx="152" cy="110" r="5" className="fill-mint" />
              </g>
            </svg>
          </div>

          <div className="grid grid-cols-2 gap-10 lg:col-span-5">
            <nav aria-labelledby="footer-nav-title">
              <p id="footer-nav-title" className="font-display text-sm font-bold tracking-[0.2em] text-accent">
                {footer.navTitle.toUpperCase()}
              </p>
              <ul className="mt-5 space-y-3">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.targetId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToId(item.targetId);
                      }}
                      className={linkClass}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {socials.length ? (
              <div>
                <p id="footer-social-title" className="font-display text-sm font-bold tracking-[0.2em] text-accent">
                  {footer.socialTitle.toUpperCase()}
                </p>
                <ul aria-labelledby="footer-social-title" className="mt-5 space-y-3">
                  {socials.map((s) => {
                    const Icon = socialIcons[s.icon];
                    return (
                      <li key={s.id}>
                        <a href={s.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                          {Icon ? <Icon size={18} aria-hidden="true" /> : null}
                          {s.label}
                          <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}
          </div>
        </div>

        {/* wordmark: decorative, the name is already in the copyright line */}
        <div
          aria-hidden="true"
          className="mt-20 flex select-none font-display font-extrabold leading-[0.8] tracking-[-0.04em] text-[clamp(3.25rem,18.5vw,16rem)] sm:mt-28"
        >
          {[...profile.displayName].map((char, i) => (
            <span key={`${char}-${i}`} className="-mx-[0.06em] -my-[0.1em] inline-block overflow-hidden px-[0.06em] py-[0.1em]">
              <motion.span
                className="wordmark-letter inline-block"
                initial={{ y: '108%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.9, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                {char}
              </motion.span>
            </span>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6">
          <p className="text-sm text-muted">
            © <span data-year>{year}</span> {siteConfig.brand}
          </p>
          <button
            type="button"
            onClick={() => scrollToId('home')}
            className="group inline-flex items-center gap-3 font-display text-sm font-medium transition-colors duration-300 hover:text-accent"
          >
            {footer.backToTop}
            <span className="grid h-11 w-11 place-items-center rounded-full border border-line transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent">
              <ArrowUp size={18} aria-hidden="true" />
            </span>
          </button>
        </div>
      </Container>
    </footer>
  );
}
