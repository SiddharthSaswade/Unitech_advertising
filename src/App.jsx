import { useEffect, useState } from 'react';

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'results', label: 'Results' },
  { id: 'industries', label: 'Industries' },
  { id: 'packages', label: 'Packages' },
  { id: 'contact', label: 'Contact' },
];

const stats = [
  { value: '2014', label: 'Founded', note: 'Pune, India' },
  { value: '100+', label: 'Clients served', note: 'Across industries' },
  { value: '10', label: 'Specialists', note: 'One senior team' },
  { value: '3 / 5 / 1', label: 'Designers / editors / manager', note: 'Built for delivery' },
];

const services = [
  {
    title: 'Page handling & social growth',
    copy: 'Daily page management, content planning and community responses that keep restaurants, hotels and growing brands active, relevant and easy to find.',
  },
  {
    title: 'Advertising with a clear target',
    copy: 'Meta campaign setup, boosted posts, audience targeting and the right objective — traffic, engagement, messages or sales — with budgets you can actually see.',
  },
  {
    title: 'Content, reels & videography',
    copy: 'Food and property photography, phone reels, camera reels and drone shots, edited into one consistent voice across every platform.',
  },
  {
    title: 'Print & brand collateral',
    copy: 'Menu cards, visiting cards, pamphlets, letterheads, opening ceremony banners and bouquet branding. All types of printing work accepted.',
  },
];

const results = [
  { value: '15.1K', label: 'Followers', context: 'Restaurant brand', meta: 'Instagram growth' },
  { value: '20K', label: 'Followers', context: 'Hospitality brand', meta: 'Instagram growth' },
  { value: '3.34M', label: 'Accounts reached', context: 'Client accounts', meta: '30-day snapshot' },
  { value: '67K', label: 'Reel interactions', context: 'Client reels', meta: '30-day snapshot' },
];

const industries = [
  {
    image: '/assets/sector-hotel.jpg',
    alt: 'Hospitality setting used for a client campaign',
    title: 'Restaurants & hotels',
    copy: 'Menu launches, room bookings, reels and reputation-building campaigns for places people choose to visit.',
  },
  {
    image: '/assets/sector-jewellery.jpg',
    alt: 'Fine jewellery presentation',
    title: 'Retail & jewellery',
    copy: 'Product storytelling and polished visual content that makes craft, trust and quality easy to see.',
  },
  {
    image: '/assets/sector-school.jpg',
    alt: 'Students in a classroom',
    title: 'Schools & education',
    copy: 'Clear, reassuring communication for admissions, events and the moments families care about most.',
  },
  {
    image: '/assets/sector-hospital.jpg',
    alt: 'Clean, modern hospital interior',
    title: 'Hospitals & healthcare',
    copy: 'Calm, credible content and print that builds confidence before the first appointment.',
  },
];

const packages = [
  {
    name: 'Gold',
    price: '₹15,000',
    period: 'per month',
    includes: ['04 social media posts monthly', '08 drone-shot camera reels monthly'],
    featured: true,
  },
  {
    name: 'Bronze',
    price: '₹12,000',
    period: 'per month',
    includes: ['04 social media posts monthly', '08 camera / phone reels monthly'],
  },
  {
    name: 'Silver',
    price: '₹10,000',
    period: 'per month',
    includes: ['04 social media posts monthly', '08 phone reels monthly'],
  },
];

const workingTerms = [
  'Restaurant teams support us during videography and photography.',
  'After a post goes live on the group, all group members should check it.',
  'Advance payment is required from the restaurant or company.',
  'Food photography dates and times are decided by us and shared with you.',
  'A 6-month or 12-month agreement is mandatory.',
];

const printServices = [
  'Menu cards', 'Visiting cards', 'Pamphlets', 'Letterheads', 'Opening ceremony banners', 'All printing work',
];

function Brand() {
  return (
    <a className="brand" href="#top">
      <span className="logo-mark">
        <img className="brand-logo" src="/assets/unitech-logo-circle.png" alt="Unitech Advertising circular logo" />
      </span>
      <span className="brand-name">UNITECH<span>ADVERTISING</span></span>
    </a>
  );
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
          <a className="mobile-nav-contact" href="mailto:unitechsocialadvertising@gmail.com">unitechsocialadvertising@gmail.com</a>
        </nav>
      </header>
      {menuOpen && <button className="nav-backdrop" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="rule"></span> Since 2014 · Pune, India</p>
          <h1>We grow brands<br />people <em>remember.</em></h1>
          <p className="hero-lede">Page handling, advertising, branding and videography for restaurants, hotels and growing businesses. Strategy first, craft always, results you can see.</p>
          <div className="hero-actions">
            <a className="btn-solid" href="#packages">See packages <span aria-hidden="true">&#8595;</span></a>
            <a className="btn-text" href="#contact">Talk to Rohit <span aria-hidden="true">&#8594;</span></a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="logo-stage">
            <div className="logo-stage-label">
              <span>Our identity</span>
              <i></i>
              <span>Since 2014</span>
            </div>
            <div className="logo-mark">
              <img className="brand-logo logo-large" src="/assets/unitech-logo-circle.png" alt="Unitech Advertising circular logo" />
            </div>
            <p className="logo-stage-caption">Creativity backed by strategy.</p>
          </div>
          <div className="hero-note">
            <span>100+</span>
            <p>clients served<br />since 2014.</p>
          </div>
        </div>
      </div>
      <div className="shell hero-foot">
        <span>Page handling</span><span>Advertising · Branding · Videography</span><span>Pune, India</span>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ['Page Handling', 'Advertising', 'Branding', 'Videography', 'Printing', 'And etc'];
  const line = items.map((item) => <span key={item}>{item}<i>&#9670;</i></span>);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">{line}{line.map((item, i) => <span key={`copy-${i}`}>{item.props.children}</span>)}</div>
    </div>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <div className="shell section-intro reveal">
        <div>
          <p className="eyebrow dark"><span className="rule"></span> 01 / About us</p>
          <h2>From one idea to<br />100+ client stories.</h2>
        </div>
        <p>Since 2014, we have been turning ideas into impactful visual stories. What began as a small initiative fuelled by passion and creativity has grown into a focused advertising brand known for precision, innovation and results.</p>
      </div>

      <div className="shell about-body">
        <div className="about-copy reveal">
          <p>Today our team of 10 includes 3 graphic designers, 5 experienced editors and 1 dedicated project manager. Each brings their own expertise to the table and helps our clients stand out in an increasingly competitive market.</p>
          <p>At the heart of our brand is a simple belief: creativity thrives when combined with strategy. We work closely with clients to understand their goals, target audiences and brand values — turning even the simplest ideas into compelling visual content that connects and converts.</p>
        </div>
        <div className="stat-grid">
          {stats.map((item) => (
            <div className="stat reveal" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
              <small>{item.note}</small>
            </div>
          ))}
        </div>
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
          <h2>Four disciplines.<br />One working team.</h2>
          <p>From the first post to the final print, every piece is made to carry the same clear, credible voice.</p>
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

function Results() {
  return (
    <section className="results" id="results">
      <div className="shell section-intro reveal">
        <div>
          <p className="eyebrow dark"><span className="rule"></span> 03 / Client results</p>
          <h2>We grow their<br /><em>social media.</em></h2>
        </div>
        <p>Selected growth figures from client profile insights and 30-day dashboards. Names are withheld; the work speaks for itself.</p>
      </div>
      <div className="shell result-grid">
        {results.map((item, index) => (
          <article className="result-card reveal" key={item.context + item.label}>
            <span className="result-index">0{index + 1}</span>
            <strong>{item.value}</strong>
            <span className="result-label">{item.label}</span>
            <div className="result-foot"><span>{item.context}</span><small>{item.meta}</small></div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="industries" id="industries">
      <div className="shell section-intro reveal">
        <div>
          <p className="eyebrow dark"><span className="rule"></span> 04 / Who we work with</p>
          <h2>Reputation-led<br />businesses.</h2>
        </div>
        <p>Restaurants and hotels first, but the same discipline travels well. We adapt the message to the sector without losing the human truth behind it.</p>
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

function Packages() {
  return (
    <section className="packages" id="packages">
      <div className="shell section-intro reveal">
        <div>
          <p className="eyebrow"><span className="rule"></span> 05 / Social media packages</p>
          <h2>Clear scopes.<br /><em>Honest pricing.</em></h2>
        </div>
        <p>Customised packages are available. Every plan is built around consistent output, clear reporting and the right mix of content for your business.</p>
      </div>
      <div className="shell package-grid">
        {packages.map((item) => (
          <article className={`package-card reveal${item.featured ? ' is-featured' : ''}`} key={item.name}>
            {item.featured && <span className="package-badge">Most chosen</span>}
            <h3>{item.name}</h3>
            <div className="package-price"><strong>{item.price}</strong><span>{item.period}</span></div>
            <ul>{item.includes.map((line) => <li key={line}>{line}</li>)}</ul>
            <a className="package-cta" href="#contact">Enquire about {item.name} <span aria-hidden="true">&#8599;</span></a>
          </article>
        ))}
      </div>
      <div className="shell print-line reveal">
        <span>Also available</span>
        <p>{printServices.join(' · ')}</p>
      </div>
    </section>
  );
}

function Working() {
  return (
    <section className="working" id="working">
      <div className="shell working-inner">
        <div className="working-copy reveal">
          <p className="eyebrow dark"><span className="rule"></span> 06 / Working together</p>
          <h2>Clear terms.<br />Fewer surprises.</h2>
          <p>Good work starts with a clear brief and a shared plan. These are the simple terms behind every collaboration.</p>
          <ol className="term-list">
            {workingTerms.map((term, index) => (
              <li key={term}><span>0{index + 1}</span>{term}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="quote-strip">
      <div className="shell quote-inner reveal">
        <p className="eyebrow dark"><span className="rule"></span> Our approach</p>
        <blockquote>“Creativity thrives when combined with strategy.”</blockquote>
        <p className="quote-source">Unitech Advertising <span>Our working belief since 2014</span></p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="shell contact-grid">
        <div className="reveal">
          <p className="eyebrow"><span className="rule"></span> 07 / Say hello</p>
          <h2>Let's grow<br />your <em>brand.</em></h2>
          <p className="contact-founder">Mr. Rohit Masalkar <span>Founder, Unitech Advertising</span></p>
        </div>
        <div className="contact-detail reveal">
          <p>Talk to us about page handling, advertising, branding, videography or print. Tell us where you are and where you want to go.</p>
          <a className="contact-email" href="mailto:unitechsocialadvertising@gmail.com">unitechsocialadvertising@gmail.com <span aria-hidden="true">&#8599;</span></a>
          <div className="contact-lines">
            <a href="tel:+919657792947">+91 96577 92947</a>
            <a href="tel:+917070686161">+91 70706 86161</a>
          </div>
          <a className="contact-social" href="https://www.instagram.com/unitech_advertising/" target="_blank" rel="noreferrer">@unitech_advertising <span aria-hidden="true">&#8599;</span></a>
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
          <p>Page handling. Advertising.<br />Branding. Videography.</p>
          <a className="footer-back" href="#top">Back to top <span aria-hidden="true">&#8593;</span></a>
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#results">Results</a>
          <a href="#industries">Industries</a>
          <a href="#packages">Packages</a>
          <a href="#working">Working terms</a>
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
          <p className="connect-note">Reach us directly.</p>
          <div className="social-row">
            <a className="social-link" href="mailto:unitechsocialadvertising@gmail.com" aria-label="Email Unitech Advertising">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
            </a>
            <a className="social-link" href="https://www.instagram.com/unitech_advertising/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="social-dot" cx="17.5" cy="6.5" r="1" /></svg>
            </a>
            <a className="social-link" href="tel:+919657792947" aria-label="Call Unitech Advertising">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3h3l1.4 4.2-2 1.5a13 13 0 0 0 6.3 6.3l1.5-2L21 14.4v3a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 4 5.2 2 2 0 0 1 6.6 3Z" /></svg>
            </a>
          </div>
        </div>
      </div>
      <div className="shell footer-bottom">
        <img
          className="footer-qr"
          src="/assets/unitech-qr.png"
          alt="QR code to unitechadvertising.com"
          width="64"
          height="64"
        />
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
    ['about', 'services', 'results', 'industries', 'packages', 'contact'].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const visual = document.querySelector('.hero-visual');
    const root = document.documentElement;
    let frame = 0;

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const travel = Math.min(Math.max(window.scrollY, 0), 1800);
        root.style.setProperty('--depth-a', `${travel * 0.035}px`);
        root.style.setProperty('--depth-b', `${travel * -0.022}px`);
        if (visual) visual.style.setProperty('--parallax', `${Math.min(travel, 800) * 0.055}px`);
      });
    };

    onScroll();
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
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Results />
        <Industries />
        <Packages />
        <Working />
        <Quote />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
