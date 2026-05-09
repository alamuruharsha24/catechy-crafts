// Catchy Carts — shared primitives
const { useState, useEffect, useRef, useCallback } = React;

// Compact wordmark logo as inline SVG data URI (no external dependency).
const LOGO_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
    <rect x="2" y="2" width="60" height="60" rx="14" fill="#0e0f12" stroke="#3a2c10" stroke-width="1.5"/>
    <path d="M16 40 L16 30 Q16 24 22 24 L42 24 Q48 24 48 30 L48 40" stroke="#f6c061" stroke-width="2" stroke-linecap="round"/>
    <circle cx="22" cy="44" r="3.2" fill="#f6c061"/>
    <circle cx="42" cy="44" r="3.2" fill="#f6c061"/>
    <rect x="20" y="28" width="24" height="3" rx="1" fill="#f6c061"/>
    <rect x="26" y="34" width="12" height="2" rx="1" fill="#f6c061" opacity="0.7"/>
  </svg>`
)}`;

// Real food-cart, truck, kiosk imagery via Unsplash (auto-format, optimized).
const U = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const PHOTOS = {
  userLogo: "img/logo.jpg",
  // Hero photos — main + 3 thumbs
  userCart1: "img/cart_5.png", // Main food truck
  userCart2: "img/cart_1.jpg", // Coffee cart 1
  userCart3: "img/cart_2.jpg", // Coffee cart 2
  userCart4: "img/cart_3.jpg", // Kiosk
  // Category card photos
  catTea:        "img/cart_1.jpg",
  catCoffee:     "img/cart_2.jpg",
  catDessert:    "img/cart_3.jpg",
  catMomo:       "img/cart_4.jpg",
  catTruck:      "img/cart_5.png",
  catKiosk:      "img/cart_3.jpg",
  catPaniPuri:   "img/cart_4.jpg",
  catTiffin:     "img/cart_2.jpg",
  catTrailer:    "img/cart_5.png",
  // Portfolio gallery
  port1: "img/cart_5.png",
  port2: "img/cart_1.jpg",
  port3: "img/cart_2.jpg",
  port4: "img/cart_3.jpg",
  port5: "img/cart_4.jpg",
  port6: "img/cart_5.png",
  port7: "img/cart_1.jpg",
  port8: "img/cart_2.jpg",
  port9: "img/cart_3.jpg",
  port10: "img/cart_4.jpg",
  port11: "img/cart_5.png",
  port12: "img/cart_1.jpg",
  // Why bento + workshop
  workshop:  "img/cart_3.jpg",
  nightCart: "img/cart_2.jpg",
  welder:    "img/cart_1.jpg",
  truckPink: "img/cart_5.png",
  // Story portraits / locations
  story1: "img/cart_4.jpg",
  story2: "img/cart_2.jpg",
  story3: "img/cart_5.png",
};

/** Photographic image with graceful loading. */
function Photo({ src, alt = "", className = "", style }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={() => setLoaded(true)}
      className={`photo ${loaded ? "is-loaded" : ""} ${className}`}
      style={style}
    />
  );
}

/** Photo placeholder w/ caption — looks like a styled "drop zone" with corner crops */
function PlaceholderPhoto({ label = "PRODUCT SHOT", tag, className = "", style }) {
  return (
    <div className={`placeholder-photo ${className}`} style={style}>
      <div className="ph-corner"></div>
      {tag ? <div className="ph-tag">{tag}</div> : null}
      <div className="ph-label">{label}</div>
    </div>
  );
}

/** Stylised "cart" silhouette — geometric placeholder for hero/category visuals.
 *  Suggests the LED-lit food carts without recreating any real photo. */
function CartGlow({ accent = "amber", sign = "CATCHY", className = "", height }) {
  const isPurple = accent === "purple";
  return (
    <div className={`cart-stage ${className}`} style={height ? { height } : undefined}>
      <div className="floor-glow"></div>
      <div className={`cart ${isPurple ? "purple" : ""}`}>
        <div className="roof"></div>
        <div className="accent-lamp l"></div>
        <div className="accent-lamp r"></div>
        <div className="led-strip led-top"></div>
        <div className="body"></div>
        <div className="signboard">{sign}</div>
        <div className="led-strip led-mid"></div>
        <div className="wheel l"></div>
        <div className="wheel r"></div>
      </div>
    </div>
  );
}

/** Image slot with a CartGlow placeholder behind it. The user can drop a photo. */
function CartSlot({ id, sign = "CATCHY", accent = "amber", label = "Drop cart photo", aspect = "4 / 3" }) {
  return (
    <div className="glow-slot glow-edge" style={{ aspectRatio: aspect, position: "relative" }}>
      <CartGlow accent={accent} sign={sign} />
      <image-slot
        id={id}
        placeholder={label}
        style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          background: "transparent", border: "0", borderRadius: 0,
        }}
      ></image-slot>
    </div>
  );
}

/** Animated number that counts up when scrolled into view */
function CountUp({ to, suffix = "", duration = 1200 }) {
  const [v, setV] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now();
        const tick = (t) => {
          const p = Math.min(1, (t - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setV(Math.round(to * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      }
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>;
}

/** Reveal-on-scroll wrapper */
function Reveal({ children, delay = 0, as = "div", className = "", style = {} }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setShown(true), delay); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(18px)",
        transition: "opacity .6s ease, transform .6s cubic-bezier(.2,.8,.2,1)"
      }}
    >
      {children}
    </Tag>
  );
}

/** Inline arrow icon */
const Arrow = ({ size = 14 }) => (
  <svg className="btn-arrow" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14"></path>
    <path d="m12 5 7 7-7 7"></path>
  </svg>
);
const ArrowUp = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7"></path>
    <path d="M7 7h10v10"></path>
  </svg>
);
const Phone = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z"></path>
  </svg>
);
const WA = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);
const IG = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.5" y2="6.5"></line>
  </svg>
);
const Pin = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);
const Mail = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

Object.assign(window, {
  PlaceholderPhoto, CartGlow, CartSlot, CountUp, Reveal, Photo, PHOTOS,
  Arrow, ArrowUp, Phone, WA, IG, Pin, Mail
});
