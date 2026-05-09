// Why us · Process · Stories · Awards

const WHY_CARDS = [
  { n: "01", t: "Custom fabrication, in-house",
    d: "No outsourced welding shops. Every joint, every LED strip, every panel — built and signed off in our Hesaraghatta workshop.",
    photo: PHOTOS.welder },
  { n: "02", t: "LED craft that pulls people in",
    d: "Our signature warm-white &amp; neon-strip combinations are tuned for night sales — proven across 540+ deliveries.",
    photo: PHOTOS.userCart2 },
  { n: "03", t: "Branding included on day one",
    d: "Logo, vinyl, signage and menu boards. Your cart leaves the workshop ready to start trading the next morning.",
    photo: PHOTOS.userCart3 },
  { n: "04", t: "Pan-India delivery",
    d: "Shipped to 14 states. We crate, transport and assemble on-site, with a dedicated build manager on call.",
    photo: PHOTOS.truckPink },
];

function Why() {
  return (
    <section className="why" id="why">
      <div className="container">
        <div className="section-hd">
          <span className="eyebrow">Why Catchy Carts</span>
          <h2>Built with the<br/>fabricator in mind.</h2>
          <p>We are a workshop first and a brand second. Every cart is welded, wired, painted and signed off in our facility — no white-labelling, no middlemen.</p>
        </div>

        <div className="why-grid">
          {WHY_CARDS.map((c, i) => (
            <Reveal key={i} className="why-card" delay={i * 80}>
              <div className="why-photo">
                <Photo src={c.photo} alt={c.t} />
              </div>
              <div className="why-body">
                <div className="why-n">{c.n}</div>
                <div className="why-t">{c.t}</div>
                <div className="why-d" dangerouslySetInnerHTML={{ __html: c.d }}></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  { n: "01", t: "Consultation", d: "30-min call to understand your cuisine, footprint, footfall and budget. Zero commitment." },
  { n: "02", t: "Design", d: "3D renders, layout drawings and a materials list. Two rounds of revisions included." },
  { n: "03", t: "Manufacturing", d: "Welding, paint, electrical and equipment install. Daily WhatsApp progress photos." },
  { n: "04", t: "Branding", d: "Logo design, signage, menu boards and vinyl wrap. Photographed on the workshop floor." },
  { n: "05", t: "Delivery", d: "Crated, shipped, assembled on-site, and a 30-day post-handover checklist." },
];

function Process() {
  return (
    <section className="process" id="process">
      <div className="container">
        <div className="section-hd">
          <span className="eyebrow">How a build runs</span>
          <h2>Five steps from idea<br/>to ribbon-cutting.</h2>
          <p>Our standard 22-day sprint. Faster on simple carts, longer on full truck conversions.</p>
        </div>
        <div className="process-rail">
          {STEPS.map((s, i) => (
            <Reveal key={i} className="step" delay={i * 80}>
              <div className="step-n">{s.n}</div>
              <div className="step-t">{s.t}</div>
              <div className="step-d">{s.d}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const STORIES = [
  { who: "Aditya R.", biz: "Just Chai · Indiranagar",
    quote: "Sold out by 10pm on launch day. The LED frame pulled people in from across the road.",
    photo: PHOTOS.userCart2 },
  { who: "Priya S.", biz: "Wafflix · Whitefield",
    quote: "Three carts in 14 months. The team handles every build identically — that consistency built our brand.",
    photo: PHOTOS.userCart3 },
  { who: "Karan M.", biz: "Coastal Cuisine Truck",
    quote: "They converted a Tata Ace into a real working kitchen with branding. Worth every rupee.",
    photo: PHOTOS.truckPink },
];

function Stories() {
  return (
    <section className="stories" id="stories">
      <div className="container">
        <div className="section-hd">
          <span className="eyebrow">Customer stories</span>
          <h2>Real founders, real kerbs.</h2>
          <p>Built by us, run by them. The full archive lives on our Instagram <a href="https://www.instagram.com/catchy_carts" target="_blank" rel="noreferrer" style={{ color: "var(--glow)" }}>@catchy_carts</a>.</p>
        </div>
        <div className="story-row">
          {STORIES.map((s, i) => (
            <Reveal key={i} className="story" delay={i * 100}>
              <div className="visual">
                <Photo src={s.photo} alt={s.biz} />
              </div>
              <div className="quote">"{s.quote}"</div>
              <div className="who">
                <div className="av">{s.who.split(" ").map(w => w[0]).join("")}</div>
                <div>
                  <div className="name">{s.who}</div>
                  <div className="biz">{s.biz}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const AWARDS_LIST = [
  { yr: "2025", t: "Best Food Cart Manufacturers in Bengaluru", body: "Karnataka Small Business Council" },
  { yr: "2024", t: "Excellence in Mobile Food Fabrication",     body: "South India F&B Awards" },
  { yr: "2024", t: "Top 10 Workshop · Industrial Design",       body: "Bengaluru Maker Summit" },
  { yr: "2023", t: "Customer Choice · Cart Builders",            body: "Just Bengaluru Reviews" },
];

function Awards() {
  return (
    <section className="awards">
      <div className="container">
        <div className="awards-hd">
          <div>
            <span className="eyebrow">Recognition</span>
            <h2 className="awards-title">Recognised by the<br/>community we build for.</h2>
          </div>
          <div className="awards-badge">
            <div className="awards-badge-num">★ 2025</div>
            <div className="awards-badge-t">Best Food Cart<br/>Manufacturers · Bengaluru</div>
          </div>
        </div>
        <div className="awards-list">
          {AWARDS_LIST.map((a, i) => (
            <Reveal key={i} className="award-row" delay={i * 80}>
              <div className="yr">{a.yr}</div>
              <div className="ttl">{a.t}</div>
              <div className="body">{a.body}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Why, Process, Stories, Awards });
