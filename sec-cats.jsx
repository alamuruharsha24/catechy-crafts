// Categories + Portfolio — using real photographs

const CATEGORIES = [
  { id: "tea",      name: "Tea Carts",        price: "₹85k",  tag: "BESTSELLER",  img: "catTea",      desc: "Compact chai counters with steel bench, glass display & gas line." },
  { id: "dessert",  name: "Dessert Carts",    price: "₹1.2L", tag: "PREMIUM",     img: "catDessert",  desc: "Backlit acrylic display, freezer-ready interiors, ice-cream / waffle layouts." },
  { id: "momo",     name: "Momo Carts",       price: "₹95k",  tag: "POPULAR",     img: "catMomo",     desc: "Steamer-friendly setups with chimney venting & front service window." },
  { id: "truck",    name: "Food Trucks",      price: "₹6.5L", tag: "FULL-BUILD",  img: "catTruck",    desc: "Tata Ace / Mahindra Bolero conversions — kitchen, sink, gas, branding, electrical." },
  { id: "kiosk",    name: "Food Kiosks",      price: "₹1.8L", tag: "MODULAR",     img: "catKiosk",    desc: "Mall, food court & event-ready kiosks. Modular, branding ready." },
  { id: "panipuri", name: "Pani Puri / Chaat", price: "₹65k",  tag: "STARTER",     img: "catPaniPuri", desc: "Chaat-friendly counters with copper accents and stainless tops." },
  { id: "tiffin",   name: "Tiffin / Fast Food", price: "₹1.4L", tag: "VOLUME",     img: "catTiffin",   desc: "High-throughput counters with heated wells, fryer cut-outs, serving rails." },
  { id: "trailer",  name: "Custom Trailers",  price: "₹4.2L", tag: "ROAD-LEGAL",  img: "catTrailer",  desc: "Tow-ready trailers with road-legal lighting, jacks, brakes & full kitchens." },
];

const FILTERS = [
  { id: "all",     label: "All" },
  { id: "small",   label: "Carts" },
  { id: "kiosk",   label: "Kiosks" },
  { id: "trucks",  label: "Trucks" },
  { id: "trailer", label: "Trailers" },
];
const FILTER_MAP = {
  small: ["tea", "dessert", "momo", "panipuri", "tiffin"],
  kiosk: ["kiosk", "tiffin"],
  trucks: ["truck"],
  trailer: ["trailer"],
};

function Categories({ openQuote }) {
  const [filter, setFilter] = React.useState("all");
  const visible = filter === "all" ? CATEGORIES : CATEGORIES.filter(c => FILTER_MAP[filter]?.includes(c.id));
  return (
    <section className="cats" id="categories">
      <div className="container">
        <div className="cats-head">
          <div className="section-hd" style={{ marginBottom: 0 }}>
            <span className="eyebrow">02 / Cart catalog</span>
            <h2>Eight ways to <em>start a business</em>.</h2>
            <p>Every build is custom — but we have field-tested templates for the most common
            mobile food formats. Pick a base, then customize.</p>
          </div>
          <div className="cat-filter" role="tablist">
            {FILTERS.map(f => (
              <button key={f.id} className={filter === f.id ? "active" : ""} onClick={() => setFilter(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <div className="cat-grid">
          {visible.map((c, i) => (
            <Reveal key={c.id} className="cat-card" delay={i * 50}>
              {c.tag && <div className="ribbon">{c.tag}</div>}
              <div className="visual">
                <Photo src={PHOTOS[c.img]} alt={c.name} />
              </div>
              <div className="meta">
                <div className="meta-l">
                  <div className="name">{c.name}</div>
                  <div className="price">From <b>{c.price}</b></div>
                </div>
                <button className="inquiry" onClick={openQuote} aria-label="Inquire">
                  <Arrow size={14} />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const PORTFOLIO_ITEMS = [
  { id: "p1",  t: "Just Chai · Indiranagar",      s: "Black + brass · Night shoot",     h: 360, img: "port1" },
  { id: "p2",  t: "Wafflix · Whitefield",         s: "Yellow gloss · LED frame",        h: 260, img: "port5" },
  { id: "p3",  t: "Boba Tea Co.",                 s: "Pink neon · Mall kiosk",          h: 320, img: "port4" },
  { id: "p4",  t: "Mr Momo · HSR",                s: "Steel + signage",                 h: 280, img: "port8" },
  { id: "p5",  t: "Coastal Cuisine · Truck",      s: "Ace conversion · Full kitchen",   h: 380, img: "port3" },
  { id: "p6",  t: "Strawbae & Co.",               s: "Pink + gold finish",              h: 240, img: "port6" },
  { id: "p7",  t: "Halli Kaapi",                  s: "Forest green · Workshop bay",     h: 300, img: "port2" },
  { id: "p8",  t: "Snack Adda · Koramangala",     s: "Red + magenta LED",               h: 260, img: "port9" },
  { id: "p9",  t: "Chai Buddy · Mobile",          s: "Magenta · Vintage trailer",       h: 340, img: "port10" },
  { id: "p10", t: "Sri Vinayaka Mini Cart",       s: "Daylight · Roadside",             h: 220, img: "port12" },
  { id: "p11", t: "Crazy Krepe",                  s: "Wood + warm white",               h: 300, img: "port7" },
  { id: "p12", t: "RLB · Outdoor",                s: "Bento style · Black + red",       h: 260, img: "port11" },
];

function Portfolio() {
  const [active, setActive] = React.useState(null);
  const close = () => setActive(null);
  const idx = active ? PORTFOLIO_ITEMS.findIndex(p => p.id === active.id) : -1;
  const next = () => setActive(PORTFOLIO_ITEMS[(idx + 1) % PORTFOLIO_ITEMS.length]);
  const prev = () => setActive(PORTFOLIO_ITEMS[(idx - 1 + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length]);
  React.useEffect(() => {
    const onKey = (e) => {
      if (!active) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <div className="section-hd">
          <span className="eyebrow">03 / Field gallery</span>
          <h2>Recently shipped<br/>from the workshop floor.</h2>
          <p>Tap any build to see it bigger. Every cart here was delivered between Jan 2024 and Apr 2026.</p>
        </div>
        <div className="masonry">
          {PORTFOLIO_ITEMS.map(p => (
            <div key={p.id} className="masonry-item" style={{ height: p.h }} onClick={() => setActive(p)}>
              <Photo src={PHOTOS[p.img]} alt={p.t} />
              <div className="caption">
                <div>
                  <div className="t">{p.t}</div>
                  <div className="s">{p.s}</div>
                </div>
                <ArrowUp />
              </div>
            </div>
          ))}
        </div>
      </div>
      {active && (
        <div className="lightbox" onClick={close}>
          <div className="frame" onClick={e => e.stopPropagation()}>
            <Photo src={PHOTOS[active.img]} alt={active.t} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", left: 24, bottom: 24, right: 24 }}>
              <div className="display" style={{ fontSize: 28, fontWeight: 600 }}>{active.t}</div>
              <div className="mono" style={{ fontSize: 11, letterSpacing: ".14em", color: "var(--ink-2)", textTransform: "uppercase", marginTop: 6 }}>{active.s}</div>
            </div>
          </div>
          <button className="close" onClick={close} aria-label="Close">×</button>
          <button className="ctrl l" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous">‹</button>
          <button className="ctrl r" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next">›</button>
        </div>
      )}
    </section>
  );
}

Object.assign(window, { Categories, Portfolio });
