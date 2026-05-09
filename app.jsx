// Catchy Carts — App root with Tweaks panel
const { useState, useEffect } = React;

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const openQuote = () => setQuoteOpen(true);

  // Apply tweaks → CSS variables on <body>
  useEffect(() => {
    const root = document.body;
    root.style.setProperty("--glow-hue", tweaks.glowHue);
    root.style.setProperty("--glow", `oklch(78% 0.18 ${tweaks.glowHue})`);
    root.style.setProperty("--glow-soft", `oklch(72% 0.16 ${tweaks.glowHue} / 0.55)`);
    root.style.setProperty("--glow-faint", `oklch(72% 0.16 ${tweaks.glowHue} / 0.18)`);
    root.dataset.dark = tweaks.darkLevel;
    root.dataset.density = tweaks.density;
    if (tweaks.density === "compact") root.style.setProperty("--pad", "clamp(16px, 3vw, 36px)");
    else root.style.setProperty("--pad", "clamp(20px, 4vw, 56px)");
    root.style.setProperty("--font-display", `"${tweaks.headerFont}", ui-sans-serif, system-ui`);
  }, [tweaks]);

  return (
    <>
      <Nav openQuote={openQuote} />
      <Hero openQuote={openQuote} />
      <Marquee />
      <Trust />
      <Categories openQuote={openQuote} />
      <Portfolio />
      <Why />
      <Process />
      <Stories />
      <Awards />
      <CTA openQuote={openQuote} />
      <Contact />
      <Footer />

      <FloatingWA openQuote={openQuote} />
      <StickyBar openQuote={openQuote} />
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Brand glow">
          <TweakSlider label="Glow hue" value={tweaks.glowHue} min={0} max={360} step={1}
            onChange={v => setTweak("glowHue", v)} />
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {[
              { name: "Amber", hue: 48 },
              { name: "Yellow", hue: 92 },
              { name: "Magenta", hue: 340 },
              { name: "Purple", hue: 295 },
              { name: "Cyan", hue: 200 },
              { name: "Green", hue: 152 },
            ].map(p => (
              <button key={p.name} onClick={() => setTweak({ glowHue: p.hue, accentName: p.name.toLowerCase() })}
                style={{
                  flex: "1 1 30%", padding: "8px 6px",
                  borderRadius: 8,
                  border: "1px solid var(--line)",
                  background: `oklch(78% 0.18 ${p.hue} / 0.12)`,
                  color: `oklch(85% 0.18 ${p.hue})`,
                  fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase",
                  cursor: "pointer"
                }}>
                {p.name}
              </button>
            ))}
          </div>
        </TweakSection>

        <TweakSection label="Background">
          <TweakRadio label="Dark level" value={tweaks.darkLevel}
            onChange={v => setTweak("darkLevel", v)}
            options={[
              { value: "deep", label: "Cool" },
              { value: "darker", label: "Black" },
              { value: "warm", label: "Warm" },
            ]} />
          <TweakRadio label="Density" value={tweaks.density}
            onChange={v => setTweak("density", v)}
            options={[
              { value: "comfortable", label: "Comfortable" },
              { value: "compact", label: "Compact" },
            ]} />
        </TweakSection>

        <TweakSection label="Typography">
          <TweakSelect label="Display font" value={tweaks.headerFont}
            onChange={v => setTweak("headerFont", v)}
            options={["Space Grotesk", "Manrope", "JetBrains Mono"]} />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
