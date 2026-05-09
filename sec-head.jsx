// Header sections — Nav, Hero, Marquee, Trust

function Nav({ openQuote }) {
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand">
          <img className="brand-logo" src={PHOTOS.userLogo} alt="Catchy Carts" />
          <span className="brand-name"><b>Catchy</b>&nbsp;Carts</span>
        </a>
        <div className="nav-links">
          <a href="#categories">Designs</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#why">Why us</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="nav-actions">
          <a href="tel:+918150825242" className="nav-phone">
            <Phone size={12} /> 8150 825 242
          </a>
          <button className="btn btn-primary btn-sm" onClick={openQuote}>
            Get a quote <Arrow size={12} />
          </button>
        </div>
      </div>
    </nav>
  );
}

function Hero({ openQuote }) {
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-meta">
          <span className="dot"></span>
          <span>Bengaluru · Workshop &amp; Fabricators · Est. 2018</span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <h1>
              Custom food carts that <span className="glow-word">grow</span> your business.
            </h1>
            <p className="hero-sub">
              We design, fabricate &amp; deliver mobile food businesses end-to-end —
              from a sketch on a napkin to a fully wired, LED-lit cart on the kerb in 22 days.
            </p>
            <div className="hero-ctas">
              <button className="btn btn-primary" onClick={openQuote}>
                Get a free quote <Arrow />
              </button>
              <a href="#categories" className="btn btn-ghost">
                View 8 cart formats
              </a>
            </div>
            <div className="hero-trust">
              <div className="hero-trust-stars">★★★★★</div>
              <div>
                <b>4.9 / 5</b>&nbsp;<span className="muted">from 180+ founders</span>
              </div>
            </div>
          </div>

          <div className="hero-stack">
            <div className="hero-main">
              <Photo src={PHOTOS.userCart1} alt="Catchy Carts — flagship build" />
              <div className="hero-tag">
                <span className="dot"></span>
                Build #CC-0487 · Just Chai · Indiranagar
              </div>
            </div>
            <div className="hero-sub-row">
              <div className="hero-thumb"><Photo src={PHOTOS.userCart3} alt="" /></div>
              <div className="hero-thumb"><Photo src={PHOTOS.userCart4} alt="" /></div>
              <div className="hero-thumb"><Photo src={PHOTOS.userCart2} alt="" /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    "Tea Carts", "Food Trucks", "Dessert Bars", "Momo Stands",
    "Pani Puri Carts", "Coffee Wagons", "Tiffin Centers", "Container Cafés",
    "Branded Kiosks", "Custom Trailers"
  ];
  const row = (
    <span>
      {items.map((t, i) => (
        <React.Fragment key={i}>{t}<i className="star"></i></React.Fragment>
      ))}
    </span>
  );
  return (
    <div className="marquee">
      <div className="marquee-track">{row}{row}</div>
    </div>
  );
}

function Trust() {
  const cells = [
    { num: 540, unit: "+", label: "Carts delivered" },
    { num: 12, unit: "+", label: "Years building" },
    { num: 14, unit: "", label: "States we ship to" },
    { num: 22, unit: "d", label: "Avg. lead time" }
  ];
  return (
    <section className="trust">
      <div className="container">
        <div className="trust-grid">
          {cells.map((c, i) => (
            <Reveal key={i} className="trust-cell" delay={i * 80}>
              <div className="num">
                <CountUp to={c.num} />
                <span className="unit">{c.unit}</span>
              </div>
              <div className="label">{c.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Nav, Hero, Marquee, Trust });
