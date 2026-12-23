import { ArrowUpRight, Mail, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/portfolio';

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onNavigate }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const goTo = (id) => {
    setOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`site-nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="site-nav__inner">
        <button
          type="button"
          className="site-nav__brand"
          onClick={() => goTo('top')}
          aria-label="Kaviyarasu J — Back to top"
          data-cursor="Top"
        >
          KJ<span>.</span>
        </button>

        <nav className="site-nav__links" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={activeId === link.id ? 'is-active' : undefined}
              onClick={(e) => {
                e.preventDefault();
                goTo(link.id);
              }}
              data-cursor={link.label}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-nav__actions">
          <a
            href="/cinematic-portofilo/index.html"
            className="cinematic-switch-banner"
            data-cursor="Cinematic"
            title="Experience Cinematic WebGL Portfolio"
          >
            <span className="switch-glow-ring" />
            <span className="switch-dot-pulse" />
            <span className="switch-badge">3D FILM</span>
            <span className="switch-title">Cinematic<span className="switch-word-extra"> Experience</span></span>
            <ArrowUpRight size={14} className="switch-arrow" />
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="site-nav__toggle"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="classic-mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <nav
        id="classic-mobile-menu"
        className={`site-nav__drawer${open ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div className="site-nav__drawer-links">
          {navLinks.map((link, idx) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              tabIndex={open ? 0 : -1}
              className={activeId === link.id ? 'is-active' : undefined}
              style={{ transitionDelay: open ? `${idx * 45}ms` : '0ms' }}
              onClick={(e) => {
                e.preventDefault();
                goTo(link.id);
              }}
            >
              <span>0{idx + 1}</span>
              {link.label}
            </a>
          ))}
        </div>

        <div className="site-nav__drawer-footer">
          <a
            href={`mailto:${profile.email}`}
            tabIndex={open ? 0 : -1}
            className="site-nav__drawer-cta"
            onClick={() => setOpen(false)}
          >
            <Mail size={16} />
            <span>Email me</span>
          </a>
          <a
            href="/cinematic-portofilo/index.html"
            tabIndex={open ? 0 : -1}
            className="site-nav__drawer-cinematic"
            onClick={() => setOpen(false)}
          >
            <span className="switch-dot-pulse" />
            <span>Switch to Cinematic Portfolio</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
    </header>
  );
}
