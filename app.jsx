/* Application principale — Élections sénatoriales Bouches-du-Rhône */

const { useState, useEffect, useRef, useMemo, useCallback } = React;
const D = window.AP_DATA;

// ===========================================================
// Tweaks (defaults persisted to disk between user sessions)
// ===========================================================
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "metric": "elusLocaux",
  "palette": "politique",
  "showLabels": "majeures",
  "dotSizing": "population",
  "showCircos": "labels"
} /*EDITMODE-END*/;

// ===========================================================
// Utilities
// ===========================================================
function fmt(n, opts = {}) {
  if (n === null || n === undefined || isNaN(n)) return "—";
  return new Intl.NumberFormat("fr-FR", opts).format(n);
}
function fmtPct(p, dec = 1) {
  if (isNaN(p)) return "—";
  return (p * 100).toFixed(dec).replace(".", ",") + " %";
}

function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash || "#/accueil");
  useEffect(() => {
    const onHash = () => setHash(window.location.hash || "#/accueil");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  // parse: "#/path/arg"
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  return {
    page: parts[0] || "accueil",
    arg: parts[1] || null,
    arg2: parts[2] || null,
    push: (p) => {window.location.hash = "#/" + p;}
  };
}

// Color scale for choropleth
function metricColor(commune, metric, palette) {
  const all = D.COMMUNES.map((c) => c[metric]).filter((v) => v != null);
  const max = Math.max(...all);
  const v = commune[metric];
  const t = Math.pow(v / max, 0.45); // gamma to spread small values
  if (palette === "neutre") {
    // ramp blanc → orange
    return mix("#FFE9D6", "#D55400", t);
  }
  if (palette === "daltonien") {
    return mix("#F1F4F9", "#1F77B4", t);
  }
  if (palette === "politique") {
    // Gagnant 2020 colors
    const winner = commune.scrutins[2020].listes[0];
    const intensity = 0.4 + t * 0.6;
    return colorWithAlpha(winner.couleur, intensity);
  }
  return mix("#FFE9D6", "#D55400", t);
}

function mix(a, b, t) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ra = pa >> 16 & 255,ga = pa >> 8 & 255,ba = pa & 255;
  const rb = pb >> 16 & 255,gb = pb >> 8 & 255,bb = pb & 255;
  const r = Math.round(ra + (rb - ra) * t);
  const g = Math.round(ga + (gb - ga) * t);
  const bl = Math.round(ba + (bb - ba) * t);
  return `rgb(${r},${g},${bl})`;
}
function colorWithAlpha(hex, t) {
  const p = parseInt(hex.slice(1), 16);
  const r = p >> 16 & 255,g = p >> 8 & 255,b = p & 255;
  // mix toward white when t is low
  const wt = 1 - t;
  return `rgb(${Math.round(r + (255 - r) * wt * 0.7)},${Math.round(g + (255 - g) * wt * 0.7)},${Math.round(b + (255 - b) * wt * 0.7)})`;
}

function dotRadius(commune, metric, mode) {
  if (mode === "uniforme") return 6;
  const value = mode === "metric" ? commune[metric] : commune.population;
  const all = D.COMMUNES.map((c) => mode === "metric" ? c[metric] : c.population);
  const max = Math.max(...all);
  const t = Math.pow(value / max, 0.5);
  return 5 + t * 22;
}

// ===========================================================
// Header / navigation
// ===========================================================
function Header({ page, push, search, setSearch, searchOpen, setSearchOpen }) {
  const ref = useRef(null);
  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setSearchOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [setSearchOpen]);

  const matches = useMemo(() => {
    if (!search.trim()) return [];
    const q = search.toLowerCase();
    return D.COMMUNES.
    filter((c) => c.name.toLowerCase().includes(q)).
    slice(0, 12);
  }, [search]);

  const navLink = (id, label) =>
  <a className={page === id ? "active" : ""}
  href={"#/" + id}
  onClick={(e) => {e.preventDefault();push(id);}}>{label}</a>;


  return (
    <header className="header">
      <div className="header-left">
        <a href="#/accueil" className="brand" onClick={(e) => {e.preventDefault();push("accueil");}} style={{ fontFamily: "Sculpin" }}>
          <span className="brand-name">Nouvelle Énergie<span style={{ color: "var(--ap-orange)" }}> 13</span></span>
          <span className="brand-tag">Élections</span>
          <span className="brand-sub">Bouches-du-Rhône · Sénatoriales</span>
        </a>
      </div>
      <nav className="nav">
        {navLink("accueil", "Accueil")}
        {navLink("carte", "Carte")}
        {navLink("tableur", "Tableur")}
        {navLink("comparer", "Comparer")}
        {navLink("apropos", "À propos")}
      </nav>
      <div className="header-right">
        <div className="search-box" ref={ref}>
          <svg className="icon-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.5" y2="16.5" />
          </svg>
          <input
            placeholder="Rechercher une commune…"
            value={search}
            onChange={(e) => {setSearch(e.target.value);setSearchOpen(true);}}
            onFocus={() => setSearchOpen(true)} />
          
          {searchOpen && matches.length > 0 &&
          <div className="search-results">
              {matches.map((c) =>
            <div key={c.id} className="row" onClick={() => {
              push("commune/" + c.id);
              setSearch("");setSearchOpen(false);
            }}>
                  <span className="nm">{c.name}</span>
                  <span className="meta">{fmt(c.population)} hab.</span>
                </div>
            )}
            </div>
          }
        </div>
      </div>
    </header>);

}

// ===========================================================
// Year scrubber (also on map page)
// ===========================================================
function YearScrubber({ year, setYear, playing, setPlaying }) {
  return (
    <div className="scrub">
      <div className="label-block">
        <div className="l1">Scrutin sénatorial</div>
        <div className="l2">{year} {year > 2025 && <span className="prev-pill">Prévision</span>}</div>
      </div>
      <div className="years">
        {D.YEARS.map((y) =>
        <button key={y}
        className={"year-pill " + (y === year ? "active" : "") + (y > 2025 ? " future" : "")}
        onClick={() => setYear(y)}>{y}</button>
        )}
      </div>
      <button className="play" onClick={() => setPlaying((p) => !p)} title="Lecture chronologique">
        {playing ? "❚❚" : "▶"}
      </button>
    </div>);

}

// Auto-advance year when playing
function useAutoplay(year, setYear, playing, setPlaying) {
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      const idx = D.YEARS.indexOf(year);
      const next = D.YEARS[(idx + 1) % D.YEARS.length];
      if (next < year) {setPlaying(false);}
      setYear(next);
    }, 1800);
    return () => clearInterval(t);
  }, [year, playing, setYear, setPlaying]);
}

// ===========================================================
// Marquee disclaimer banner
// ===========================================================
function Marquee() {
  const items = [
    { warn: true,  text: <><b>Usage strictement interne</b> — Nouvelle Énergie 13 · ne pas diffuser hors cellule élections</> },
    { warn: false, text: <>Données démographiques basées sur INSEE 2022 · résultats sénatoriaux historiques officiels</> },
    { warn: false, text: <>Projection 2026 = simulation à partir des tendances 2008→2020, à recalibrer après dépôt des listes</> },
    { warn: true,  text: <><b>Confidentiel</b> · contient les coordonnées des adhérents NE13 — RGPD</> },
    { warn: false, text: <>Prochain scrutin sénatorial : <b>27 septembre 2026</b> · série 2 · 8 sièges Bouches-du-Rhône</> },
    { warn: false, text: <>Mise à jour mai 2026 · build v0.4.0 · src/elections-13</> },
  ];
  const Loop = () => items.map((it, i) =>
    <span key={i} className={"marquee-item " + (it.warn ? "warn" : "")}>
      <span className="pip"></span>{it.text}
    </span>
  );
  return (
    <div className="marquee" role="status" aria-label="Bandeau d'information interne">
      <div className="marquee-track">
        <Loop /><Loop />
      </div>
    </div>
  );
}

Object.assign(window, { fmt, fmtPct, useHashRoute, metricColor, dotRadius, mix, Header, Marquee, YearScrubber, useAutoplay });