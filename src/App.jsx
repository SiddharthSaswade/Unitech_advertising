import { useEffect, useState } from 'react';

const navItems = [
  { id: 'industries', label: 'Industries' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'studio', label: 'Studio' },
  { id: 'contact', label: 'Contact' },
];

const industries = [
  {
    image: '/assets/sector-hotel.jpg',
    alt: 'Resort pool and hospitality setting',
    title: 'Hotels & hospitality',
    copy: 'Brand stories, booking journeys and campaigns that turn interest into stays.',
  },
  {
    image: '/assets/sector-jewellery.jpg',
    alt: 'Fine jewellery presentation',
    title: 'Jewellery & retail',
    copy: 'Desire, trust and craft — expressed in identities and experiences that sell.',
  },
  {
    image: '/assets/sector-school.jpg',
    alt: 'Students in a classroom',
    title: 'Schools & education',
    copy: 'Clear positioning and admissions communication that speaks to families.',
  },
  {
    image: '/assets/sector-hospital.jpg',
    alt: 'Clean, modern hospital interior',
    title: 'Hospitals & healthcare',
    copy: 'Calm, credible communication that builds confidence before the first visit.',
  },
];

const cases = [
  {
    size: 'large',
    image: '/assets/sector-hotel.jpg',
    alt: 'Hotel resort setting used in a branding campaign',
    meta: 'Hospitality / Brand & digital',
    year: '2025',
    title: 'The stay begins before the booking',
    copy: 'A warmer identity and booking experience for a coastal hotel group.',
  },
  {
    size: 'small',
    image: '/assets/sector-jewellery.jpg',
    alt: 'Jewellery campaign composition',
    meta: 'Jewellery / Campaign',
    year: '2025',
    title: 'Every piece has a story',
    copy: 'A campaign that made craft the reason to visit.',
  },
  {
    size: 'small',
    image: '/assets/sector-school.jpg',
    alt: 'Students learning in a school classroom',
    meta: 'Education / Brand & admissions',
    year: '2024',
    title: 'A school families could see themselves in',
    copy: 'Repositioning that brought clarity to the admissions journey.',
  },
  {
    size: 'large',
    image: '/assets/sector-hospital.jpg',
    alt: 'Modern hospital interior used in healthcare communications',
    meta: 'Healthcare / Digital experience',
    year: '2024',
    title: 'Reassurance, designed into every step',
    copy: 'A clearer, calmer digital experience for patients and families.',
  },
];

const services = [
  { title: 'Brand & identity', copy: 'Positioning, naming, visual identity and guidelines that hold up across every touchpoint.' },
  { title: 'Campaigns & media', copy: 'Bookings, footfall, admissions and appointments — campaigns built around a clear result.' },
  { title: 'Digital experience', copy: 'Websites and enquiry journeys designed to be intuitive, fast and genuinely useful.' },
  { title: 'Content & production', copy: 'Photography, film and social content that carries the same voice from first look to final decision.' },
];

const principles = [
  { title: 'Sector fluency', copy: 'We speak the language of hospitality, retail, education and care.' },
  { title: 'Senior hands', copy: 'The people you meet are the people who do the work.' },
  { title: 'Measured outcomes', copy: 'Beautiful work is only the beginning. We track what it changes.' },
];

function Brand() {
  return (
    <a className="brand" href="#top">
      <span className="logo-frame"><img src="/assets/unitech-logo.png" alt="Unitech Advertising logo" /></span>
      <span className="brand-name">UNITECH<span>ADVERTISING</span></span>
    </a>
  );
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min((window.scrollY / max) * 100, 100) : 0);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const closeOnResize = () => {
      if (window.innerWidth > 800) setMenuOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('resize', closeOnResize);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      window.removeEventListener('resize', closeOnResize);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="shell header-row">
          <Brand />
          <nav className="nav" aria-label="Primary navigation">
            {navItems.map((item) => <a href={`#${item.id}`} key={item.id}>{item.label}</a>)}
          </nav>
          <a className="header-cta" href="#contact">Start a brief <span aria-hidden="true">&#8599;</span></a>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobileNav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span></span><span></span>
          </button>
        </div>
        <nav className={`mobile-nav${menuOpen ? ' is-open' : ''}`} id="mobileNav" aria-label="Mobile navigation" hidden={!menuOpen}>
          {navItems.map((item, index) => (
            <a href={`#${item.id}`} key={item.id} onClick={() => setMenuOpen(false)}>
              <span className="mobile-nav-text">{item.label}</span>
              <small>0{index + 1}</small>
            </a>
          ))}
          <a className="mobile-nav-contact" href="mailto:hello@unitechadvertising.com">hello@unitechadvertising.com</a>
        </nav>
      </header>
      {menuOpen && <button className="nav-backdrop" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}
    </>
  );
}

function MobileActionBar() {
  return (
    <div className="mobile-action-bar">
      <span>Have a project in mind?</span>
      <a href="#contact">Let's talk <i aria-hidden="true">&#8599;</i></a>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="shell hero-grid">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span className="rule"></span> Advertising for the businesses people trust</p>
          <h1>For places people <em>choose,</em><br />trust and remember.</h1>
          <p className="hero-lede">Hotels, jewellers, schools and hospitals. We build brands and campaigns for businesses where reputation is everything.</p>
          <div className="hero-actions">
            <a className="btn-solid" href="#work">See our work <span aria-hidden="true">&#8595;</span></a>
            <a className="btn-text" href="#contact">Tell us your challenge <span aria-hidden="true">&#8594;</span></a>
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="logo-feature reveal-image">
            <div className="feature-top"><span>Our identity</span><span>Est. 2018</span></div>
            <img src="/assets/unitech-logo.png" alt="Original Unitech Advertising logo in its supplied red and cream colours" />
            <p>The mark behind the work.</p>
          </div>
          <div className="hero-note">
            <span>04</span>
            <p>industries, one discipline:<br />understand the people first.</p>
          </div>
        </div>
      </div>
      <div className="shell hero-foot">
        <span>Unitech Advertising studio</span><span>Pune, India</span><span>Brand · Campaign · Digital · Content</span>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ['Hospitality', 'Jewellery', 'Education', 'Healthcare'];
  const line = items.map((item) => <span key={item}>{item}<i>&#9670;</i></span>);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">{line}{line.map((item, i) => <span key={`copy-${i}`}>{item.props.children}</span>)}</div>
    </div>
  );
}

function Industries() {
  return (
    <section className="industries" id="industries">
      <div className="shell section-intro reveal">
        <div>
          <p className="eyebrow dark"><span className="rule"></span> Who we work with</p>
          <h2>Built for the businesses<br />we know best.</h2>
        </div>
        <p>Every sector has its own language. We learn it, then find the idea that makes people stop, feel something and act.</p>
      </div>

      <div className="shell industry-grid">
        {industries.map((item, index) => (
          <article className="industry-card reveal" key={item.title}>
            <div className="industry-image reveal-image">
              <img src={item.image} alt={item.alt} loading="lazy" />
            </div>
            <span className="industry-num">0{index + 1}</span>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="work" id="work">
      <div className="shell section-intro reveal">
        <div>
          <p className="eyebrow dark"><span className="rule"></span> 01 / Selected work</p>
          <h2>Work that earns <em>attention.</em></h2>
        </div>
        <p>A few recent examples across the sectors we know. Each one started with a business question, not a creative trend.</p>
      </div>

      <div className="shell case-grid">
        {cases.map((item, index) => (
          <article className={`case case-${item.size} reveal`} key={item.title}>
            <a className="case-image reveal-image" href="#contact" aria-label={`View project: ${item.title}`}>
              <img src={item.image} alt={item.alt} loading="lazy" />
            </a>
            <div className="case-meta"><span>{item.meta}</span><span>{item.year}</span></div>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
            <span className="case-index" aria-hidden="true">0{index + 1}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services" id="services">
      <div className="shell services-grid">
        <div className="services-head reveal">
          <p className="eyebrow"><span className="rule"></span> 02 / What we do</p>
          <h2>One studio.<br />Four disciplines.</h2>
          <p>Strategy and craft working together, shaped around the outcome your business actually needs.</p>
        </div>
        <div className="service-list">
          {services.map((item, index) => (
            <article className="service reveal" key={item.title}>
              <span>0{index + 1}</span>
              <div><h3>{item.title}</h3><p>{item.copy}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section className="studio" id="studio">
      <div className="shell studio-grid">
        <figure className="studio-image reveal-image">
          <img src="/assets/studio.jpg" alt="Calm, light-filled studio workspace" loading="lazy" />
          <figcaption>Our studio, Pune</figcaption>
        </figure>
        <div className="studio-copy reveal">
          <p className="eyebrow dark"><span className="rule"></span> 03 / The studio</p>
          <h2>We ask better questions before we make anything.</h2>
          <p>A small senior team of strategists, designers and makers. We work close to the people who run the business, because the best ideas usually come from understanding the detail others skip.</p>
          <div className="principles">
            {principles.map((item) => (
              <div key={item.title}><strong>{item.title}</strong><span>{item.copy}</span></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="quote-strip">
      <div className="shell quote-inner reveal">
        <p className="eyebrow"><span className="rule"></span> In their words</p>
        <blockquote>“They understood our business before we finished explaining it. The work was sharper, warmer and more useful than we expected.”</blockquote>
        <p className="quote-source">Rohit Masalkar <span>Founder, UNITECH</span></p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="shell contact-grid">
        <div className="reveal">
          <p className="eyebrow"><span className="rule"></span> 04 / Say hello</p>
          <h2>Tell us what<br />you're <em>building.</em></h2>
        </div>
        <div className="contact-detail reveal">
          <p>Whether it's a new hotel, a growing school, a jewellery brand or a care facility, we would like to hear what you are working on.</p>
          <a className="contact-email" href="mailto:hello@unitechadvertising.com">hello@unitechadvertising.com <span aria-hidden="true">&#8599;</span></a>
          <p className="contact-small">Pune, India</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-intro">
          <Brand />
          <p>Advertising for the places<br />people choose and trust.</p>
          <a className="footer-back" href="#top">Back to top <span aria-hidden="true">&#8593;</span></a>
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <a href="#industries">Industries</a>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#studio">Studio</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-col footer-visit">
          <h3>Visit</h3>
          <div className="visit-block">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>
            <div><strong>Pune, India</strong><span>Unitech Advertising studio</span></div>
          </div>
          <div className="visit-hours"></div>
        </div>

        <div className="footer-col footer-connect">
          <h3>Connect</h3>
          <p className="connect-note">Follow us on.</p>
          <div className="social-row">
            <a className="social-link" href="mailto:hello@unitechadvertising.com" aria-label="Email Unitech Advertising">       
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
            </a>
            <a className="social-link" href="https://www.instagram.com/unitech_advertising?jplx=MXZ2d290dHUyN20xYw==" target="_blank" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="social-dot" cx="17.5" cy="6.5" r="1" /></svg>
            </a>
            <a className="social-link" href="#contact" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9v10M6 5.5h.01M11 19V9m0 3.5c0-2 1.1-3.5 3-3.5s3 1.5 3 3.5V19" /></svg>
            </a>
          </div>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>&copy; {new Date().getFullYear()} Unitech Advertising. All rights reserved.</span>
      </div>
    </footer>
  );
}

function useSiteAnimations() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = document.querySelectorAll('.reveal, .reveal-image');

    if (reduced || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const links = document.querySelectorAll('.nav a');
    if (!('IntersectionObserver' in window) || !links.length) return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle('is-current', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['industries', 'work', 'services', 'studio', 'contact'].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const visual = document.querySelector('.hero-visual');
    if (!visual) return undefined;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const offset = Math.min(window.scrollY, 800) * 0.055;
        visual.style.setProperty('--parallax', `${offset}px`);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
}

export default function App() {
  useSiteAnimations();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Industries />
        <Work />
        <Services />
        <Studio />
        <Quote />
        <Contact />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
