import { Canvas, useFrame } from '@react-three/fiber';
import emailjs from '@emailjs/browser';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowUpRight } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import profilePortrait from './assets/profile-portrait.png';
import techVisualSheet from './assets/tech-visual-sheet.png';
import manifestoImg1 from './assets/manifesto-1.png';
import manifestoImg2 from './assets/manifesto-2.png';
import manifestoImg3 from './assets/manifesto-3.png';
import manifestoImg4 from './assets/manifesto-4.png';
import Navbar from './components/Navbar';
import { certifications, education, experience, featuredProjects, profile, projects, skills } from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const accent = '#e0ff00';

const manifesto = [
  {
    number: '01 / Frontend',
    title: 'Interactive Interfaces',
    desc: 'Built dynamic dashboards, workflows and AI-driven UI experiences.',
    img: manifestoImg1,
  },
  {
    number: '02 / Backend',
    title: 'Scalable Workflows',
    desc: 'Developed workflow-based backend systems with Flask and FastAPI.',
    img: manifestoImg2,
  },
  {
    number: '03 / Cloud',
    title: 'Azure Systems',
    desc: 'Worked with Azure Functions, APIM and cloud-based deployments.',
    img: manifestoImg3,
  },
  {
    number: '04 / AI',
    title: 'AI Product Integration',
    desc: 'Integrated LLM outputs into real-world business workflows.',
    img: manifestoImg4,
  },
];

const differentiators = [
  {
    label: '01 / Outcomes',
    titleA: 'AI WORKFLOW',
    titleB: 'AUTOMATION',
    desc: 'Reduced manual underwriting effort by 50–60% through LLM-powered workflow automation and structured output pipelines.',
  },
  {
    label: '02 / Outcomes',
    titleA: 'SCALABLE PLATFORM',
    titleB: 'SYSTEMS',
    desc: 'Built configurable workflow systems and centralized platforms supporting multiple applications.',
  },
  {
    label: '03 / Outcomes',
    titleA: 'PRODUCTION',
    titleB: 'OWNERSHIP',
    desc: 'Primary L3 support owner managing critical production issues across frontend, backend, cloud and AI systems.',
  },
];

const projectReel = [
  ...projects,
  {
    title: 'Azure Function Workflows',
    type: 'Serverless Backend',
    description: 'Function App services for production workflows, data processing, and API orchestration.',
    tags: ['Azure', 'Python', 'APIM'],
  },
  {
    title: 'Dynamic Content Renderer',
    type: 'AI + UI Rendering',
    description: 'JSON-based rendering patterns for structured AI output inside interactive web interfaces.',
    tags: ['JSON', 'AI', 'Angular'],
  },
];

const visualPositions = ['0% 0%', '50% 0%', '100% 0%', '0% 100%', '50% 100%', '100% 100%'];
const fallingTech = [
  { label: 'Angular', glyph: 'A', tone: 'angular' },
  { label: 'Python', glyph: 'Py', tone: 'python' },
  { label: 'FastAPI', glyph: 'F', tone: 'api' },
  { label: 'Azure', glyph: 'Az', tone: 'azure' },
  { label: 'AI', glyph: 'AI', tone: 'ai' },
  { label: 'MongoDB', glyph: 'DB', tone: 'db' },
  { label: 'APIM', glyph: '{}', tone: 'api' },
  { label: 'Git', glyph: 'Git', tone: 'git' },
  { label: 'Security', glyph: 'S', tone: 'security' },
  { label: 'Docker', glyph: 'Do', tone: 'azure' },
  { label: 'TypeScript', glyph: 'TS', tone: 'api' },
  { label: 'Stripe', glyph: '$', tone: 'security' },
  { label: 'DevOps', glyph: '∞', tone: 'azure' },
];

function useLenis() {
  const lenisRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarse) return undefined;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.85 });
    lenisRef.current = lenis;
    const update = (time) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenisRef.current = null;
      lenis.destroy();
      gsap.ticker.remove(update);
    };
  }, []);

  return lenisRef;
}

function Cursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    let moveTimer = null;
    let currentLabel = '';

    const move = (event) => {
      if (!ringRef.current || !dotRef.current) return;
      gsap.to(ringRef.current, { x: event.clientX, y: event.clientY, duration: 0.9, ease: 'elastic.out(1, 0.65)' });
      gsap.set(dotRef.current, { x: event.clientX, y: event.clientY });

      if (currentLabel === 'Move mouse') {
        gsap.to(ringRef.current.querySelector('span'), { opacity: 0, duration: 0.15 });
        clearTimeout(moveTimer);
        moveTimer = setTimeout(() => {
          if (ringRef.current) {
            gsap.to(ringRef.current.querySelector('span'), { opacity: 1, duration: 0.2 });
          }
        }, 300);
      }
    };

    const enter = (event) => {
      if (!ringRef.current) return;
      currentLabel = event.currentTarget.getAttribute('data-cursor');
      ringRef.current.querySelector('span').textContent = currentLabel || '';
      gsap.to(ringRef.current, { width: currentLabel ? 160 : 64, height: 42, borderRadius: 999, background: 'rgba(0,0,0,0.28)' });

      if (currentLabel === 'Move mouse') {
        gsap.to(ringRef.current.querySelector('span'), { opacity: 1, duration: 0.2 });
      } else {
        gsap.to(ringRef.current.querySelector('span'), { opacity: currentLabel ? 1 : 0, duration: 0.2 });
      }
    };

    const leave = () => {
      if (!ringRef.current) return;
      currentLabel = '';
      clearTimeout(moveTimer);
      gsap.to(ringRef.current, { width: 42, height: 42, background: 'transparent' });
      gsap.to(ringRef.current.querySelector('span'), { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('mousemove', move, { passive: true });
    const targets = document.querySelectorAll('[data-cursor]');
    targets.forEach((item) => {
      item.addEventListener('mouseenter', enter);
      item.addEventListener('mouseleave', leave);
    });

    return () => {
      clearTimeout(moveTimer);
      window.removeEventListener('mousemove', move);
      targets.forEach((item) => {
        item.removeEventListener('mouseenter', enter);
        item.removeEventListener('mouseleave', leave);
      });
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span />
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}

function LoaderHero() {
  return (
    <section className="loader-stage">
      <div id="loading-bar" />
      <p className="desktop-note">Shift to desktop for best experience</p>
      <div className="top-mark">KJ</div>
      <HeroFrame />
    </section>
  );
}

function HeroFrame() {
  const portraitRef = useRef(null);

  useEffect(() => {
    const element = portraitRef.current;
    if (!element || window.matchMedia('(pointer: coarse)').matches) return undefined;

    const move = (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      element.style.setProperty('--mx', x.toFixed(3));
      element.style.setProperty('--my', y.toFixed(3));
    };

    const leave = () => {
      element.style.setProperty('--mx', '0');
      element.style.setProperty('--my', '0');
    };

    element.addEventListener('mousemove', move);
    element.addEventListener('mouseleave', leave);

    return () => {
      element.removeEventListener('mousemove', move);
      element.removeEventListener('mouseleave', leave);
    };
  }, []);

  return (
    <section id="hero-wrapper" className="hero-wrapper">
      <div className="loading-word" aria-hidden="true">
        {'LOADING  PORTFOLIO'.split('').map((letter, index) => (
          <span key={`${letter}-${index}`} style={{ animationDelay: `${index * 20}ms` }}>
            {letter === ' ' ? '\u00a0' : letter}
          </span>
        ))}
      </div>

      <p className="hero-bg-word">Product</p>

      <div className="hero-grid">
        <header className="hero-left">
          <button className="hero-logo" data-cursor="Logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            KJ
          </button>

          <div className="hero-status" data-cursor="Available">
            <p>Current Status</p>
            <div>
              <span className="ping-dot" />
              <strong>
                Available for
                <br />
                <em>Projects</em>
              </strong>
            </div>
          </div>

          <div className="hero-name">
            <span className="hero-name-line" />
            <div>
              <p>Hi, my name is</p>
              <h1>
                <span>K</span>AVIYARASU <span>J</span>
              </h1>
            </div>
          </div>
        </header>

        <div className="hero-portrait-wrap">
          <div ref={portraitRef} className="hero-portrait" data-cursor="Product Engineer">
            <img className="portrait-img portrait-main" src={profilePortrait} alt="Kaviyarasu J profile portrait" />
            <img className="portrait-img portrait-ghost portrait-red" src={profilePortrait} alt="" aria-hidden="true" />
            <img className="portrait-img portrait-ghost portrait-cyan" src={profilePortrait} alt="" aria-hidden="true" />
            <span className="portrait-scan" aria-hidden="true" />
            <span className="portrait-shine" aria-hidden="true" />
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-title-stack">
            <div>
              <span>01</span>
              <h2>
                Product
              </h2>
            </div>
            <div>
              <span>02</span>
              <h2>
                Engine<span>er</span>
              </h2>
            </div>
          </div>

          <div className="hero-subtitle-desc">
            <h3>PRODUCT ENGINEER | AI WORKFLOW SYSTEMS</h3>
            <p>Building scalable AI-powered applications using Angular, Python, Azure and workflow-driven architectures.</p>
          </div>

          <a className="hero-cta" href={`mailto:${profile.email}`} data-cursor="Email me">
            <span>
              <small>Get In Touch</small>
              <strong>Let&apos;s talk</strong>
            </span>
            <i>
              <ArrowUpRight size={24} />
            </i>
          </a>
        </div>
      </div>

      <nav className="hero-socials" aria-label="Social links">
        <span />
        <a href={profile.linkedin} target="_blank" rel="noreferrer" data-cursor="Open LinkedIn">
          LinkedIn
        </a>
        <a href={`mailto:${profile.email}`} data-cursor="Send mail">
          Email
        </a>
        <a href={`tel:${profile.phone}`} data-cursor="Call">
          Phone
        </a>
      </nav>

      <aside className="side-text">
        <span />
        <i />
        <p>Design - build - deploy</p>
      </aside>
    </section>
  );
}

function ParticleField({ active, count, isMobile }) {
  const points = useRef(null);
  const activeRef = useRef(active);

  const shapes = useMemo(() => {
    const sphere = [];
    const card = [];
    const wave = [];
    const diamond = [];

    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const polar = Math.acos(2 * Math.random() - 1);

      // 1. Double Sphere (Inner 70% radius, heavy density; Outer lower density)
      const isInner = i < count * 0.75; // 75% inner, 25% outer
      const baseRadius = isInner ? 2.0 : 2.85; // Inner ~70% of Outer
      const radius = baseRadius + (Math.random() - 0.5) * 0.3;
      sphere.push(radius * Math.sin(polar) * Math.cos(angle), radius * Math.sin(polar) * Math.sin(angle), radius * Math.cos(polar));

      // 2. Database Cylinder (Tech/Backend) instead of Card
      const dbAngle = Math.random() * Math.PI * 2;
      const isSurface = Math.random() > 0.4;
      const dbRadius = isSurface ? 2.2 + (Math.random() - 0.5) * 0.15 : Math.sqrt(Math.random()) * 2.2;
      const dbY = (Math.random() - 0.5) * 4.5;
      const dbRingY = [-1.5, 0, 1.5][Math.floor(Math.random() * 3)];
      const isRing = Math.random() > 0.85;
      const finalDbY = isRing ? dbRingY + (Math.random() - 0.5) * 0.1 : dbY;
      card.push(dbRadius * Math.cos(dbAngle), finalDbY, dbRadius * Math.sin(dbAngle));

      // 3. Wave
      const x = (i / count - 0.5) * 9;
      wave.push(x, Math.sin(x * 1.6) * 1.2, Math.cos(x * 1.6) * 1.2);

      // 4. Diamond
      const dx = 2 * Math.random() - 1;
      const dy = 2 * Math.random() - 1;
      const dz = 2 * Math.random() - 1;
      const scale = 3.4 / (Math.abs(dx) + Math.abs(dy) + Math.abs(dz) + 0.01);
      diamond.push(dx * scale, dy * scale, dz * scale);
    }

    return [sphere, card, wave, diamond].map((shape) => new Float32Array(shape));
  }, [count]);

  const positions = useMemo(() => new Float32Array(shapes[0]), [shapes]);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useFrame((state) => {
    if (!points.current) return;
    const target = shapes[activeRef.current] || shapes[0];
    const attr = points.current.geometry.attributes.position;

    const lerpSpeed = isMobile ? 0.075 : 0.035;
    for (let i = 0; i < attr.array.length; i += 1) {
      attr.array[i] += (target[i] - attr.array[i]) * lerpSpeed;
    }

    attr.needsUpdate = true;
    points.current.rotation.y += isMobile ? 0.008 : 0.002;
    points.current.rotation.x = isMobile
      ? 0.22 + Math.sin(state.clock.elapsedTime * 0.45) * 0.14
      : Math.sin(state.clock.elapsedTime * 0.2) * 0.12;
  });

  // On mobile landscape stage, scale down slightly so ALL 3D silhouettes float
  // cleanly between the top badge and bottom tab pills with zero edge touch.
  const shapeScale = isMobile
    ? (active === 2 ? 0.74 : active === 1 ? 0.76 : 0.84)
    : 1;

  return (
    <points ref={points} scale={shapeScale} position={[0, isMobile ? 0.28 : 0, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        color={accent}
        size={isMobile ? 0.068 : 0.026}
        transparent
        opacity={isMobile ? 0.96 : 0.82}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function ImpactMetricsSection() {
  const metrics = [
    { number: 'AI + FULL STACK', label: 'PRODUCT ENGINEERING' },
    { number: '50–60%', label: 'MANUAL EFFORT REDUCTION' },
    { number: 'L3', label: 'PRODUCTION OWNERSHIP' },
  ];

  return (
    <section className="metrics-bar-section">
      <div className="metrics-bar-grid">
        {metrics.map((metric, i) => (
          <div key={i} className="metric-bar-item" data-cursor="Impact">
            <span className="metric-num">{metric.number}</span>
            <span className="metric-label">{metric.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const shapeNames = ['Sphere · Automation', 'Cylinder · Systems', 'Wave · Production'];

function ApartSection() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [isMobileView, setIsMobileView] = useState(() => (typeof window !== 'undefined' ? window.innerWidth < 768 : false));
  const rootRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = (e) => setIsMobileView(e.matches);
    setIsMobileView(mq.matches);
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Sample device tier once on mount so the WebGL canvas is never torn down during scroll/resize
  const perf = useMemo(() => {
    if (typeof window === 'undefined') return { count: 5200, dpr: [1, 1.6], isMobile: false };
    const w = window.innerWidth;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (w < 768) return { count: reduced ? 1600 : 2600, dpr: [1, 1.5], isMobile: true };
    if (w < 1024) return { count: reduced ? 2000 : 3200, dpr: [1, 1.4], isMobile: false };
    return { count: reduced ? 2800 : 5200, dpr: [1, 1.6], isMobile: false };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { rootMargin: '120px 0px 120px 0px', threshold: 0 },
      );
      observer.observe(root);
    } else {
      setInView(true);
    }

    const canvas = root.querySelector('.apart-canvas');
    const triggers = differentiators.map((_, index) =>
      ScrollTrigger.create({
        trigger: `.apart-panel-${index}`,
        start: 'top 58%',
        end: 'bottom 42%',
        onEnter: () => setActive(index),
        onEnterBack: () => setActive(index),
      }),
    );

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const pinTrigger = ScrollTrigger.create({
        trigger: '.apart-wrap',
        start: 'top top',
        end: 'bottom bottom',
        onEnter: () => canvas?.classList.add('is-fixed'),
        onEnterBack: () => {
          canvas?.classList.remove('is-bottom');
          canvas?.classList.add('is-fixed');
        },
        onLeave: () => {
          canvas?.classList.remove('is-fixed');
          canvas?.classList.add('is-bottom');
        },
        onLeaveBack: () => {
          canvas?.classList.remove('is-fixed', 'is-bottom');
        },
      });
      return () => {
        canvas?.classList.remove('is-fixed', 'is-bottom');
        pinTrigger.kill();
      };
    });

    return () => {
      observer?.disconnect();
      mm.revert();
      triggers.forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section ref={rootRef} id="about" className="apart-section">
      <h2 className="section-heading">
        <span>What</span> Sets Me Apart
      </h2>
      <div className="apart-wrap">
        <div className="apart-canvas" data-cursor="Interactive">
          <div className="apart-stage-meta" aria-hidden="true">
            <span className="apart-stage-dot" />
            <span>{shapeNames[active] || shapeNames[0]}</span>
          </div>
          <Canvas
            frameloop={inView ? 'always' : 'demand'}
            camera={{ position: [0, 0, perf.isMobile ? 9.6 : 9], fov: perf.isMobile ? 40 : 42 }}
            dpr={perf.dpr}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <ambientLight intensity={0.8} />
            <ParticleField active={active} count={perf.count} isMobile={perf.isMobile} />
          </Canvas>
          {isMobileView && (
            <div className="apart-shape-tabs" role="tablist" aria-label="Particle shape selector">
              {['01 Automation', '02 Platform', '03 Ownership'].map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={active === idx}
                  className={active === idx ? 'is-active' : undefined}
                  onClick={() => setActive(idx)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="apart-copy">
          {differentiators.map((item, index) => (
            <article
              key={item.titleB}
              className={`apart-panel apart-panel-${index}${active === index ? ' is-active' : ''}`}
              onClick={isMobileView ? () => setActive(index) : undefined}
            >
              <p>{item.label}</p>
              <h3>{item.titleA}</h3>
              <h3>{item.titleB}</h3>
              <span>{item.desc}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RealitySection() {
  return (
    <section id="reality" className="reality-section" data-cursor="Move mouse">
      <div className="reality-mask">
        <img src={techVisualSheet} alt="" />
      </div>
      <div className="reality-content">
        <h2>
          <span>Bring</span> your logic into production
        </h2>
      </div>
    </section>
  );
}

function WorkSection() {
  return (
    <section id="projects" className="work-section">
      <h2 className="section-heading">
        <span>The</span> Artworks
      </h2>
      <div className="work-scroller">
        {projectReel.map((project, index) => (
          <article key={project.title} className="work-card" data-cursor="View Project">
            <div className="work-top">
              <span>Project #{index + 1}</span>
              <a href="#contact">Contact</a>
            </div>
            <div className="work-preview">
              <img className="work-image" src={techVisualSheet} alt="" style={{ objectPosition: visualPositions[index % visualPositions.length] }} />
              <div className="preview-window">
                <i />
                <i />
                <i />
              </div>
              <strong>{String(index + 1).padStart(2, '0')}</strong>
            </div>
            <h3>
              <span>{project.title.split(' ')[0]}</span> {project.title.split(' ').slice(1).join(' ')}
            </h3>
            <p>{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ManifestoSection() {
  const [activeTile, setActiveTile] = useState(null);

  return (
    <section className="manifesto-section">
      <h2 className="section-heading">
        <span>The</span> Manifesto
      </h2>
      <div className="manifesto-slider">
        {manifesto.map((slide, index) => (
          <article
            key={slide.number}
            className={`manifesto-slide${activeTile === index ? ' is-focused' : ''}`}
            data-cursor="Scroll"
            onClick={() => setActiveTile((prev) => (prev === index ? null : index))}
          >
            <div className="manifesto-image" style={{ '--index': index }}>
              <img src={slide.img} alt={slide.title} loading="lazy" />
              <span>{slide.number}</span>
            </div>
            <div className="manifesto-copy">
              <small>{slide.number}</small>
              <h3>{slide.title}</h3>
              <p className="manifesto-desc">{slide.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PremiumGlowCard({ children, className = "" }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--mouse-x", "-999px");
    cardRef.current.style.setProperty("--mouse-y", "-999px");
  };

  return (
    <div
      className={`premium-glow-card ${className}`}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="premium-card-glow" />
      <div className="premium-card-content">{children}</div>
    </div>
  );
}

function ExperienceSection() {
  const skillList = skills.flatMap((skill) => skill.items);

  return (
    <section id="experience" className="details-section">
      <div>
        <h2>
          Full-stack product engineer focused on <span>Angular, Python, Azure, and AI.</span>
        </h2>
        <p>{profile.about}</p>
        <div className="skill-marquee">
          {skillList.slice(0, 18).map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </div>
      <aside>
        <PremiumGlowCard className="experience-card">
          <h3>{experience[0].role}</h3>
          <p>{experience[0].company}</p>
          <small>{experience[0].duration}</small>
          <ul>
            {experience[0].details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </PremiumGlowCard>

        <PremiumGlowCard className="education-card">
          <strong>{education.degree}</strong>
          <span>{education.college}</span>
          <span>
            {education.year} / CGPA {education.cgpa}
          </span>
        </PremiumGlowCard>

        <div className="cert-grid">
          {certifications.map((cert) => (
            <PremiumGlowCard key={cert.title} className="cert-card">
              <strong>{cert.title}</strong>
              <span>{cert.items.join(' / ')}</span>
            </PremiumGlowCard>
          ))}
        </div>
      </aside>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="skills-section">
      <h2 className="section-heading">
        <span>Technical</span> Skills
      </h2>
      <div className="skills-grid">
        {skills.map((cat) => (
          <PremiumGlowCard key={cat.group} className="skill-group-card">
            <h3>{cat.group}</h3>
            <ul>
              {cat.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </PremiumGlowCard>
        ))}
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="projects-section">
      <h2 className="section-heading">
        <span>Featured</span> Projects
      </h2>
      <div className="projects-grid">
        {featuredProjects.map((proj, idx) => (
          <PremiumGlowCard key={idx} className="project-card">
            <div className="project-card-header">
              <span>Project #{idx + 1}</span>
            </div>
            <h3>{proj.title}</h3>

            <div className="project-impact-box">
              <span className="impact-label">IMPACT</span>
              <p className="impact-value">{proj.impact}</p>
            </div>

            <div className="project-tech">
              {proj.tech.map((t) => (
                <span key={t} className="tech-tag">{t}</span>
              ))}
            </div>
          </PremiumGlowCard>
        ))}
      </div>
    </section>
  );
}

function Footer({ onTop }) {
  return (
    <>
      <section className="footer-spacer" aria-hidden="true">
        <span />
      </section>
      <footer id="contact" className="big-footer">
        <p>
          <i />
          Available for new projects
        </p>
        <a href={`mailto:${profile.email}`} data-cursor="Email">
          Let&apos;s
        </a>
        <a href={`tel:${profile.phone}`} data-cursor="Call">
          Talk
        </a>
        <div className="big-footer__meta">
          <span>Kaviyarasu J (C) 2026</span>
          <nav aria-label="Footer contact links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" data-cursor="Open LinkedIn">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} data-cursor="Send mail">
              Email
            </a>
            <a href={`tel:${profile.phone}`} data-cursor="Call">
              Phone
            </a>
          </nav>
          <button type="button" onClick={onTop}>^ Back to top</button>
        </div>
      </footer>
    </>
  );
}

export default function App() {
  const lenisRef = useLenis();

  const scrollToSection = useCallback(
    (id) => {
      if (id === 'top') {
        if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.0 });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.getElementById(id);
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -72, duration: 1.0 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [lenisRef],
  );

  useEffect(() => {
    const cleanupFns = [];
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = () => window.innerWidth >= 1024;

    const unlockScroll = () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.documentElement.classList.add('hero-ready');
      ScrollTrigger.refresh();
    };

    const ctx = gsap.context(() => {
      const heroWrapper = document.getElementById('hero-wrapper');

      if (prefersReduced) {
        gsap.set(['.loading-word', '.top-mark', '.desktop-note', '#loading-bar'], { opacity: 0, display: 'none' });
        gsap.set('#hero-wrapper', { width: '100%', height: isDesktop() ? '100%' : 'auto', borderRadius: 0 });
        gsap.set('.hero-bg-word', { opacity: 0.1, x: isDesktop() ? -110 : 0, xPercent: isDesktop() ? 0 : -50, yPercent: isDesktop() ? 0 : -50, scale: 1 });
        gsap.set('.hero-portrait', { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 });
        gsap.set('.hero-name-line', { scaleY: 1 });
        gsap.set('.hero-logo, .hero-status, .hero-name, .hero-title-stack > div, .hero-subtitle-desc, .hero-cta, .hero-socials, .side-text', {
          opacity: 1,
          x: 0,
          y: 0,
        });
        unlockScroll();
      } else {
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';

        // Safety net so scroll can never stay permanently locked
        const safetyTimer = setTimeout(unlockScroll, 5000);
        cleanupFns.push(() => clearTimeout(safetyTimer));

        const isMobileInit = window.innerWidth < 1024;
        const tl = gsap.timeline({
          delay: isMobileInit ? 1.15 : 1.9,
          defaults: { ease: 'expo.inOut' },
        });
        gsap.set('.hero-bg-word, .hero-logo, .hero-status, .hero-name, .hero-title-stack > div, .hero-subtitle-desc, .hero-cta, .hero-socials, .side-text', {
          opacity: 0,
        });
        gsap.set('.hero-portrait', { opacity: 0, clipPath: 'inset(0% 50% 0% 50%)', scale: 1.14 });
        gsap.set('.hero-name-line', { scaleY: 0 });

        tl.to('#loading-bar', { width: '100%', duration: 0.55 })
          .to(['.loading-word span', '.top-mark', '.desktop-note'], { yPercent: -130, opacity: 0, stagger: 0.01, duration: 0.35, ease: 'power2.out' })
          .to('#hero-wrapper', {
            width: '100%',
            height: isMobileInit ? 'auto' : '100%',
            borderRadius: 0,
            duration: 0.45,
            onComplete: () => {
              clearTimeout(safetyTimer);
              if (heroWrapper && window.innerWidth < 1024) {
                heroWrapper.style.height = 'auto';
                heroWrapper.style.minHeight = '100svh';
              }
              unlockScroll();
            },
          })
          .to('.hero-bg-word', { opacity: 0.1, x: isMobileInit ? 0 : -110, xPercent: isMobileInit ? -50 : 0, yPercent: isMobileInit ? -50 : 0, scale: 1, duration: isMobileInit ? 1.2 : 2.0 }, '-=0.2')
          .to('.hero-portrait', { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: isMobileInit ? 1.0 : 1.5 }, '-=1.6')
          .to('.hero-name-line', { scaleY: 1, duration: 0.9 }, '-=1.0')
          .to('.hero-title-stack > div', { opacity: 1, x: 0, stagger: 0.11, duration: 1.0 }, '-=0.9')
          .to(['.hero-name', '.hero-logo', '.hero-status', '.hero-subtitle-desc', '.hero-cta'], { opacity: 1, y: 0, stagger: 0.07, duration: 0.8 }, '-=0.75')
          .to(['.hero-socials', '.side-text'], { opacity: 1, duration: 0.7 }, '-=0.4');
      }

      gsap.utils.toArray('.section-heading').forEach((heading) => {
        if (prefersReduced) return;
        gsap.from(heading.children, {
          yPercent: 105,
          opacity: 0,
          stagger: 0.08,
          duration: 0.75,
          ease: 'back.out(1.4)',
          scrollTrigger: { trigger: heading, start: 'top 84%', once: true },
        });
      });

      const reality = document.querySelector('.reality-section');
      let canSpawn = true;
      const spawnTechChip = (event) => {
        if (!reality || window.innerWidth < 1024 || prefersReduced || !canSpawn) return;
        canSpawn = false;
        const item = fallingTech[Math.floor(Math.random() * fallingTech.length)];
        const chip = document.createElement('span');
        const glyph = document.createElement('i');
        const label = document.createElement('b');
        chip.className = `tech-fall-chip tech-fall-${item.tone}`;
        glyph.textContent = item.glyph;
        label.textContent = item.label;
        chip.append(glyph, label);
        chip.style.left = `${event.clientX - 28}px`;
        chip.style.top = `${event.clientY - 24}px`;
        chip.style.setProperty('--twirl', `${Math.random() * 100 - 50}px`);
        chip.style.setProperty('--rot', `${Math.random() * 120 - 60}deg`);
        document.body.appendChild(chip);
        setTimeout(() => chip.remove(), 2800);
        setTimeout(() => {
          canSpawn = true;
        }, 110);
      };
      reality?.addEventListener('mousemove', spawnTechChip);
      cleanupFns.push(() => reality?.removeEventListener('mousemove', spawnTechChip));

      const media = gsap.matchMedia();

      // Desktop (>= 1024px): preserve dramatic scale, horizontal manifesto pin, and width reveal
      media.add('(min-width: 1024px)', () => {
        if (heroWrapper && document.documentElement.classList.contains('hero-ready')) {
          heroWrapper.style.height = '100%';
          heroWrapper.style.minHeight = '';
        }

        if (!prefersReduced) {
          gsap.from('.reality-section', {
            scale: 0.22,
            scrollTrigger: {
              trigger: '.reality-section',
              start: 'top 75%',
              end: 'top 35%',
              scrub: 1.5,
            },
          });

          const manifestoSlider = document.querySelector('.manifesto-slider');
          if (manifestoSlider) {
            const manifestoDistance = () => Math.max(0, manifestoSlider.scrollWidth - window.innerWidth + window.innerWidth * 0.2);
            const manifestoTween = gsap.to('.manifesto-slider', {
              x: () => -manifestoDistance(),
              ease: 'none',
              scrollTrigger: {
                trigger: '.manifesto-section',
                start: 'top top',
                end: () => `+=${manifestoDistance()}`,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
              },
            });

            gsap.utils.toArray('.manifesto-slide').forEach((slide) => {
              gsap.from(slide, {
                opacity: 0,
                y: 80,
                scale: 0.85,
                rotateZ: 6,
                duration: 1.2,
                ease: 'back.out(1.4)',
                scrollTrigger: {
                  trigger: slide,
                  containerAnimation: manifestoTween,
                  start: 'left 95%',
                  toggleActions: 'play none none reverse',
                },
              });
            });
          }

          gsap.from('.manifesto-image', {
            width: 0,
            stagger: 0.1,
            duration: 1.3,
            ease: 'expo.inOut',
            scrollTrigger: { trigger: '.manifesto-section', start: 'top 45%', once: true },
          });
        }
      });

      // Tablet & Mobile (< 1024px): clean compact grids, collage & staggered scroll animations
      media.add('(max-width: 1023px)', () => {
        if (heroWrapper && document.documentElement.classList.contains('hero-ready')) {
          heroWrapper.style.height = 'auto';
          heroWrapper.style.minHeight = '100svh';
        }

        if (!prefersReduced) {
          gsap.from('.reality-section', {
            scale: 0.92,
            opacity: 0.55,
            scrollTrigger: {
              trigger: '.reality-section',
              start: 'top 90%',
              end: 'top 45%',
              scrub: 0.9,
            },
          });

          // Manifesto 2x2 collage assemble animation (tiles glide inward from slight angles)
          gsap.utils.toArray('.manifesto-slide').forEach((slide, idx) => {
            const fromLeft = idx % 2 === 0;
            const fromTop = idx < 2;
            gsap.from(slide, {
              x: fromLeft ? -22 : 22,
              y: fromTop ? 20 : 32,
              rotateZ: fromLeft ? -3 : 3,
              scale: 0.9,
              opacity: 0,
              duration: 0.65,
              delay: idx * 0.06,
              ease: 'back.out(1.3)',
              scrollTrigger: {
                trigger: '.manifesto-slider',
                start: 'top 86%',
                once: true,
              },
            });
          });

          // Technical Skills 2-col grid staggered pop-in
          gsap.from('.skill-group-card', {
            y: 22,
            scale: 0.93,
            opacity: 0,
            duration: 0.52,
            stagger: { amount: 0.36, from: 'start' },
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.skills-grid',
              start: 'top 86%',
              once: true,
            },
          });

          // Featured Projects staggered rise
          gsap.from('.project-card', {
            y: 24,
            scale: 0.95,
            opacity: 0,
            duration: 0.58,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.projects-grid',
              start: 'top 86%',
              once: true,
            },
          });

          // Differentiator compact panels subtle entrance
          gsap.utils.toArray('.apart-panel').forEach((panel) => {
            gsap.from(panel, {
              y: 18,
              opacity: 0.25,
              duration: 0.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: panel,
                start: 'top 88%',
                once: true,
              },
            });
          });
        }
      });

      gsap.to('.footer-spacer span', {
        height: '100%',
        ease: 'none',
        scrollTrigger: { trigger: '.footer-spacer', start: 'top 80%', end: 'bottom 55%', scrub: 1.2 },
      });

      if (!prefersReduced) {
        gsap.from('.big-footer > a', {
          yPercent: 80,
          skewY: 5,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power4.out',
          scrollTrigger: { trigger: '.big-footer', start: 'top 70%', once: true },
        });
      }
    });

    const onResizeRefresh = (() => {
      let timer;
      return () => {
        clearTimeout(timer);
        timer = setTimeout(() => ScrollTrigger.refresh(), 180);
      };
    })();
    window.addEventListener('resize', onResizeRefresh, { passive: true });
    window.addEventListener('orientationchange', onResizeRefresh, { passive: true });

    return () => {
      window.removeEventListener('resize', onResizeRefresh);
      window.removeEventListener('orientationchange', onResizeRefresh);
      cleanupFns.forEach((cleanup) => cleanup());
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      ctx.revert();
    };
  }, []);

  return (
    <>
      <Cursor />
      <Navbar onNavigate={scrollToSection} />
      <main className="replica-site">
        <LoaderHero />
        <ImpactMetricsSection />
        <ApartSection />
        <RealitySection />
        <ManifestoSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <Footer onTop={() => scrollToSection('top')} />
      </main>
    </>
  );
}
