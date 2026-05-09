// Contact, Footer, Floating WhatsApp, Sticky bar

function CTA({ openQuote }) {
  return (
    <section style={{ padding: "clamp(72px, 9vw, 140px) 0", borderTop: "1px solid var(--line)" }}>
      <div className="container" style={{ position: "relative", textAlign: "center" }}>
        <span className="eyebrow" style={{ justifyContent: "center" }}>08 / Get your dream cart</span>
        <h2 className="display" style={{
          fontSize: "clamp(48px, 8vw, 124px)",
          fontWeight: 500,
          margin: "20px 0 32px",
          lineHeight: 0.95,
          letterSpacing: "-0.035em",
          textWrap: "balance"
        }}>
          Let's build the<br/>
          <em style={{ color: "var(--glow)", fontStyle: "italic", fontWeight: 400 }}>cart that pays you back</em>.
        </h2>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn btn-primary" onClick={openQuote}>Get a free quote <Arrow /></button>
          <a className="btn btn-ghost" href="#contact">Visit the workshop <Arrow /></a>
        </div>
        <div style={{
          marginTop: 40,
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          letterSpacing: ".18em",
          textTransform: "uppercase",
          color: "var(--ink-3)"
        }}>
          Hesaraghatta Road · Bengaluru · Mon–Sat · 09:00–19:00
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = React.useState(false);
  const [form, setForm] = React.useState({ name: "", phone: "", city: "", type: "Tea Carts", budget: "₹65k – ₹1.5L", msg: "" });
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-hd">
          <span className="eyebrow">09 / Get in touch</span>
          <h2>Tell us what you<br/>want to sell.</h2>
          <p>We reply on WhatsApp within 30 minutes during workshop hours. Or call directly — both lines below ring the workshop floor.</p>
        </div>
        <div className="contact-grid">
          <form className="contact-form" onSubmit={submit}>
            <div className="row2">
              <div className="field">
                <label>Your name</label>
                <input value={form.name} onChange={upd("name")} placeholder="Aditya R." required />
              </div>
              <div className="field">
                <label>Phone / WhatsApp</label>
                <input value={form.phone} onChange={upd("phone")} placeholder="+91 ..." required />
              </div>
            </div>
            <div className="row2">
              <div className="field">
                <label>City of operation</label>
                <input value={form.city} onChange={upd("city")} placeholder="Bengaluru" />
              </div>
              <div className="field">
                <label>Cart type</label>
                <select value={form.type} onChange={upd("type")}>
                  {CATEGORIES.map(c => <option key={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>
            <div className="field">
              <label>Approx. budget</label>
              <select value={form.budget} onChange={upd("budget")}>
                <option>Below ₹65k</option>
                <option>₹65k – ₹1.5L</option>
                <option>₹1.5L – ₹3L</option>
                <option>₹3L – ₹6L</option>
                <option>₹6L+</option>
              </select>
            </div>
            <div className="field">
              <label>Tell us about your idea</label>
              <textarea value={form.msg} onChange={upd("msg")} placeholder="A 6 ft tea cart, dark wood with brass accents, opening near Whitefield by Aug…" />
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: "flex-start" }}>
              {sent ? "✓ Sent — we'll WhatsApp you" : "Send inquiry"} <Arrow />
            </button>
            <div className="mono" style={{ fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--ink-3)" }}>
              By submitting, you agree to be contacted on WhatsApp / phone. No spam.
            </div>
          </form>

          <div className="contact-aside">
            <div className="aside-card">
              <div className="head">
                <div className="h">Workshop</div>
                <span className="chip">OPEN</span>
              </div>
              <a className="line" href="#"><Pin />157/2, Doddabyalakere, Shivakote Post,<br/>Hesaraghatta Road, Bengaluru – 560089</a>
              <div className="hairline"></div>
              <a className="line" href="tel:+918150825242"><Phone /> +91 8150 825 242</a>
              <a className="line" href="tel:+918050662206"><Phone /> +91 8050 662 206</a>
              <a className="line" href="mailto:catchycarts22@gmail.com"><Mail /> catchycarts22@gmail.com</a>
              <a className="line" href="https://www.instagram.com/catchy_carts" target="_blank" rel="noreferrer"><IG /> @catchy_carts · Instagram</a>
            </div>

            <div className="aside-card" style={{ padding: 0, overflow: "hidden" }}>
              <iframe
                title="Catchy Carts Workshop · Hesaraghatta Road, Bengaluru"
                src="https://www.google.com/maps?q=Hesaraghatta+Road+Bengaluru+560089&output=embed"
                style={{ width: "100%", aspectRatio: "4 / 3", border: 0, display: "block", filter: "grayscale(0.4) contrast(1.05)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div style={{ padding: "14px 18px", borderTop: "1px solid var(--line)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <div className="mono" style={{ fontSize: 11, letterSpacing: ".14em", color: "var(--ink-2)", textTransform: "uppercase" }}>
                  Hesaraghatta Rd · 560089
                </div>
                <a className="btn btn-ghost btn-sm" href="https://maps.app.goo.gl/9ALmxw9MKhVRZH3W7" target="_blank" rel="noreferrer">Open in Maps <Arrow size={12} /></a>
              </div>
            </div>

            <div className="aside-card">
              <div className="h" style={{ marginBottom: 4 }}>Hours</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "8px 16px", fontSize: 14 }}>
                <span style={{ color: "var(--ink-2)" }}>Mon — Sat</span><span className="mono">09:00 — 19:00</span>
                <span style={{ color: "var(--ink-2)" }}>Sunday</span><span className="mono">By appointment</span>
                <span style={{ color: "var(--ink-2)" }}>Public holidays</span><span className="mono">Closed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <div className="brand" style={{ marginBottom: 14 }}>
              <img className="brand-logo" src={PHOTOS.userLogo} alt="Catchy Carts" />
              <div className="brand-name"><b>Catchy</b> Carts</div>
            </div>
            <p style={{ color: "var(--ink-2)", maxWidth: "44ch", lineHeight: 1.5, fontSize: 14, margin: 0 }}>
              Bengaluru-based manufacturer of customised food carts, trucks, kiosks &amp; trailers.
              Designed, fabricated and delivered in-house since 2018.
            </p>
            <div className="chips" style={{ marginTop: 18 }}>
              <span className="chip">FSSAI READY</span>
              <span className="chip">PAN-INDIA</span>
              <span className="chip">EMI AVAILABLE</span>
            </div>
          </div>
          <div>
            <h4>Catalog</h4>
            <ul>
              <li><a href="#categories">Tea Carts</a></li>
              <li><a href="#categories">Dessert Carts</a></li>
              <li><a href="#categories">Momo Carts</a></li>
              <li><a href="#categories">Food Trucks</a></li>
              <li><a href="#categories">Kiosks &amp; Trailers</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#why">Why us</a></li>
              <li><a href="#process">Process</a></li>
              <li><a href="#stories">Success stories</a></li>
              <li><a href="#contact">Workshop visit</a></li>
              <li><a href="https://www.instagram.com/catchy_carts" target="_blank" rel="noreferrer">Instagram</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+918150825242">+91 8150 825 242</a></li>
              <li><a href="tel:+918050662206">+91 8050 662 206</a></li>
              <li><a href="mailto:catchycarts22@gmail.com">catchycarts22@gmail.com</a></li>
              <li><a href="#contact">Hesaraghatta, Bengaluru</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-big">Explore the <em>cart world</em>.</div>
        <div className="footer-bottom">
          <div>© 2026 CATCHY CARTS · ALL RIGHTS RESERVED</div>
          <div>BUILT IN BENGALURU · WORKSHOP #04</div>
        </div>
      </div>
    </footer>
  );
}

function FloatingWA({ openQuote }) {
  const [open, setOpen] = React.useState(false);
  const quickQuestions = [
    "I want a tea cart — what's included?",
    "Do you ship outside Karnataka?",
    "What's the lead time on a food truck?",
    "Can I see your workshop?",
  ];
  return (
    <div className="fab">
      {open && (
        <div className="wa-popup">
          <div className="t">Chat with the workshop</div>
          <div className="s">Replies in 30 min during work hours. Pick a question or call directly.</div>
          <div className="q">
            {quickQuestions.map((q, i) => (
              <button key={i} onClick={() => { setOpen(false); openQuote(); }}>→ {q}</button>
            ))}
          </div>
          <a href="tel:+918150825242" className="btn btn-ghost" style={{ width: "100%", justifyContent: "center", padding: "12px" }}>
            <Phone size={13} /> 8150 825 242
          </a>
        </div>
      )}
      <button className="wa-btn" onClick={() => setOpen(!open)}>
        <span className="pulse"></span>
        <WA /> {open ? "Close" : "WhatsApp us"}
      </button>
    </div>
  );
}

function StickyBar({ openQuote }) {
  return (
    <div className="sticky-bar">
      <a href="tel:+918150825242" className="call"><Phone size={13} /> Call</a>
      <a className="call" href="https://www.instagram.com/catchy_carts" target="_blank" rel="noreferrer"><IG /></a>
      <a onClick={openQuote} className="quote">Get a quote</a>
    </div>
  );
}

/** Quote modal */
function QuoteModal({ open, onClose }) {
  const [step, setStep] = React.useState(0);
  const [data, setData] = React.useState({ type: "Tea Carts", budget: "₹65k – ₹1.5L", phone: "", name: "" });
  React.useEffect(() => { if (open) setStep(0); }, [open]);
  if (!open) return null;
  return (
    <div className="lightbox" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        width: "min(560px, 94vw)",
        background: "var(--bg-1)",
        border: "1px solid var(--line)",
        borderRadius: "var(--r-lg)",
        padding: "32px",
        position: "relative"
      }}>
        <button className="close" onClick={onClose} aria-label="Close">×</button>
        <div className="eyebrow" style={{ marginBottom: 14 }}>STEP {step + 1} OF 3 · Free quote</div>
        {step === 0 && (
          <>
            <h3 className="display" style={{ fontSize: 32, fontWeight: 600, margin: "0 0 8px", letterSpacing: "-0.02em" }}>What kind of cart?</h3>
            <p style={{ color: "var(--ink-2)", margin: "0 0 24px" }}>Pick the closest format — we'll customize from there.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {CATEGORIES.map(c => (
                <button key={c.id} onClick={() => setData({ ...data, type: c.name })}
                  style={{
                    padding: "14px 16px", textAlign: "left",
                    background: data.type === c.name ? "var(--glow)" : "var(--bg-2)",
                    color: data.type === c.name ? "oklch(15% 0 90)" : "var(--ink-0)",
                    border: "1px solid var(--line)",
                    borderColor: data.type === c.name ? "var(--glow)" : "var(--line)",
                    borderRadius: 10,
                    fontFamily: "var(--font-display)",
                    fontWeight: 500
                  }}>
                  {c.name}
                </button>
              ))}
            </div>
            <button className="btn btn-primary" onClick={() => setStep(1)} style={{ marginTop: 24 }}>Continue <Arrow /></button>
          </>
        )}
        {step === 1 && (
          <>
            <h3 className="display" style={{ fontSize: 32, fontWeight: 600, margin: "0 0 8px", letterSpacing: "-0.02em" }}>What's your budget?</h3>
            <p style={{ color: "var(--ink-2)", margin: "0 0 24px" }}>Honest range — we'll match you to the right tier.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["Below ₹65k", "₹65k – ₹1.5L", "₹1.5L – ₹3L", "₹3L – ₹6L", "₹6L+"].map(b => (
                <button key={b} onClick={() => setData({ ...data, budget: b })} style={{
                  padding: "14px 16px", textAlign: "left",
                  background: data.budget === b ? "var(--glow)" : "var(--bg-2)",
                  color: data.budget === b ? "oklch(15% 0 90)" : "var(--ink-0)",
                  border: "1px solid var(--line)",
                  borderColor: data.budget === b ? "var(--glow)" : "var(--line)",
                  borderRadius: 10,
                  fontFamily: "var(--font-display)",
                  fontWeight: 500
                }}>
                  {b}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
              <button className="btn btn-ghost" onClick={() => setStep(0)}>← Back</button>
              <button className="btn btn-primary" onClick={() => setStep(2)}>Continue <Arrow /></button>
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <h3 className="display" style={{ fontSize: 32, fontWeight: 600, margin: "0 0 8px", letterSpacing: "-0.02em" }}>How can we reach you?</h3>
            <p style={{ color: "var(--ink-2)", margin: "0 0 24px" }}>We'll WhatsApp you a 3-render concept within 24 hours. No fees.</p>
            <div className="row2">
              <div className="field"><label>Name</label><input value={data.name} onChange={e => setData({ ...data, name: e.target.value })} /></div>
              <div className="field"><label>WhatsApp</label><input value={data.phone} onChange={e => setData({ ...data, phone: e.target.value })} /></div>
            </div>
            <div style={{
              marginTop: 18, padding: 14, borderRadius: 10,
              background: "var(--bg-2)", border: "1px solid var(--line)",
              fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: ".06em", color: "var(--ink-1)"
            }}>
              SUMMARY → {data.type} · {data.budget}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
              <button className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn-primary" onClick={() => { onClose(); }}>
                Send to workshop <Arrow />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { CTA, Contact, Footer, FloatingWA, StickyBar, QuoteModal });
