/* Page Comparer — deux communes côte à côte */

function PageComparer({ year, setYear, playing, setPlaying, arg, push }) {
  // Pick two reasonable defaults: largest commune and Aix-en-Provence (or 2nd largest)
  const defaults = useMemo(() => {
    const sorted = [...D.COMMUNES].sort((a, b) => b.population - a.population);
    const a = sorted[0]?.id || "aix-en-provence";
    const b = D.BY_ID["aix-en-provence"] && sorted[0]?.id !== "aix-en-provence"
      ? "aix-en-provence" : (sorted[1]?.id || a);
    return { a, b };
  }, []);
  const [ida, setIda] = useState(arg && D.BY_ID[arg] ? arg : defaults.a);
  const [idb, setIdb] = useState(
    arg && D.BY_ID[arg] && arg !== defaults.b ? defaults.b : (arg === defaults.a ? defaults.b : defaults.b)
  );
  useEffect(() => { if (arg && D.BY_ID[arg] && arg !== ida) setIda(arg); }, [arg]);

  const a = D.BY_ID[ida] || D.COMMUNES[0];
  const b = D.BY_ID[idb] || D.COMMUNES[1];

  const sortedNames = useMemo(
    () => [...D.COMMUNES].sort((x, y) => x.name.localeCompare(y.name, "fr")),
    []
  );

  return (
    <div className="container">
      <div className="eyebrow-orange">Analyse comparative</div>
      <h1 className={"page-title" + (year === 2026 ? " blink-2026" : "")}>Comparer deux communes</h1>
      <p className="page-sub">Mettez en regard la composition électorale, les résultats du scrutin sénatorial et la dynamique politique de deux communes du département.</p>

      <YearScrubber year={year} setYear={setYear} playing={playing} setPlaying={setPlaying} />

      {year === 2026 && (
        <div className="disclaimer-2026">
          <div className="dh">
            <span className="dot-blink"></span>
            <span className="kicker">Projection 2026 · Hypothèses retenues</span>
          </div>
          <ul>
            <li><b>Reconduction du collège électoral 2020</b> ajusté du renouvellement municipal de mars 2026.</li>
            <li><b>Participation</b> projetée à 95 % (moyenne historique des sénatoriales 2008‑2020).</li>
            <li><b>Reports de voix</b> modélisés à partir de 2020 et des municipales 2026, pondérés par la couleur du maire élu.</li>
            <li><b>Aléa</b> ± 4 points par liste · Monte‑Carlo 5 000 itérations.</li>
          </ul>
          <div className="df">À confronter au dépôt officiel des listes (J‑7 du scrutin).</div>
        </div>
      )}

      <div className="compare-grid">
        <CompareCol commune={a} year={year} other={b} setId={setIda} sortedNames={sortedNames} push={push} />
        <CompareCol commune={b} year={year} other={a} setId={setIdb} sortedNames={sortedNames} push={push} />
      </div>

      <div style={{ marginTop: 22 }} className="card elev">
        <h3 className="card-title">Synthèse · différences clés</h3>
        <SynthesisGrid a={a} b={b} year={year} />
      </div>
    </div>
  );
}

function CompareCol({ commune: c, year, other, setId, sortedNames, push }) {
  const s = c.scrutins[year];
  const sOther = other.scrutins[year];
  const winner = s.listes[0];

  return (
    <div className="compare-col">
      <select className="compare-picker" value={c.id} onChange={(e) => setId(e.target.value)}>
        {sortedNames.map(o => (
          <option key={o.id} value={o.id}>{o.name}</option>
        ))}
      </select>
      <h2>{c.name}</h2>
      <div className="sub">{c.epciLong} · INSEE {c.insee}</div>

      <div className="kpi-row" style={{ gridTemplateColumns: "1fr 1fr 1fr", marginBottom: 16 }}>
        <Mini lbl="Habitants" val={fmt(c.population)} delta={c.population - other.population} />
        <Mini lbl="Électeurs" val={fmt(c.electeurs)} delta={c.electeurs - other.electeurs} />
        <Mini lbl="Élus locaux" val={fmt(c.elusLocaux)} delta={c.elusLocaux - other.elusLocaux} />
      </div>

      <div style={{
        background: c.maire ? "var(--ap-black)" : "var(--ap-gray-100)",
        color: c.maire ? "white" : "var(--fg-3)",
        borderRadius: 10, padding: "12px 14px", marginBottom: 14
      }}>
        <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.85, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          Maire élu en 2026
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20, letterSpacing: "-0.01em", margin: "2px 0", fontStyle: c.maire ? "normal" : "italic" }}>
          {c.maire || "Maire à préciser"}
        </div>
        <div style={{ fontSize: 12, opacity: 0.9 }}>
          {c.parti || "Étiquette à préciser"}{c.tour ? " · " + c.tour : ""}
        </div>
      </div>

      <div style={{ fontSize: 12, fontWeight: 700, color: "var(--fg-4)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>
        Toutes les listes — {year}
      </div>
      <div className="bar-list">
        {s.listes.map(l => (
          <div key={l.code} className="bar-row">
            <div className="top">
              <span className="lbl"><span className="swatch" style={{ background: l.couleur }}></span>{l.code}</span>
              <span className="pct">{fmtPct(l.pct, 1)}</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: (l.pct * 100) + "%", background: l.couleur }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 14 }}>
        <button
          onClick={() => push("commune/" + c.id)}
          style={{ width: "100%", padding: "10px 12px", border: "1px solid var(--border-strong)", borderRadius: 8,
                   background: "white", color: "var(--ap-black)", fontWeight: 700, fontSize: 13, cursor: "pointer",
                   fontFamily: "var(--font-body)" }}>
          Voir la fiche complète →
        </button>
      </div>
    </div>
  );
}

function Mini({ lbl, val, delta }) {
  const sign = delta > 0 ? "+" : "";
  const color = delta > 0 ? "var(--ok)" : delta < 0 ? "var(--danger)" : "var(--fg-4)";
  return (
    <div style={{ background: "var(--ap-gray-50)", borderRadius: 8, padding: "10px 12px" }}>
      <div style={{ fontSize: 11, color: "var(--fg-4)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>{lbl}</div>
      <div style={{ fontSize: 20, fontWeight: 800, color: "var(--ap-black)", fontFamily: "var(--font-display)", letterSpacing: "-0.01em" }}>{val}</div>
      {delta !== undefined && (
        <div style={{ fontSize: 11, color, fontWeight: 700, marginTop: 2 }}>
          {sign}{fmt(delta)} vs autre
        </div>
      )}
    </div>
  );
}

function SynthesisGrid({ a, b, year }) {
  const sa = a.scrutins[year];
  const sb = b.scrutins[year];
  // common codes
  const codesA = sa.listes.map(l => l.code);
  const codesB = sb.listes.map(l => l.code);
  const common = codesA.filter(c => codesB.includes(c));
  const rows = common.map(code => {
    const la = sa.listes.find(x => x.code === code);
    const lb = sb.listes.find(x => x.code === code);
    return { code, couleur: la.couleur, nom: la.nom, ap: la.pct, bp: lb.pct, delta: la.pct - lb.pct };
  }).sort((x, y) => Math.abs(y.delta) - Math.abs(x.delta));

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "120px 1fr 1fr 100px", gap: 0, alignItems: "center", padding: "6px 0", borderBottom: "1px solid var(--border-hairline)", fontSize: 11, fontWeight: 700, color: "var(--fg-4)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
        <div>Liste</div>
        <div>{a.name}</div>
        <div>{b.name}</div>
        <div style={{ textAlign: "right" }}>Écart</div>
      </div>
      {rows.map(r => (
        <div key={r.code} style={{ display: "grid", gridTemplateColumns: "120px 1fr 1fr 100px", gap: 0, alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--ap-gray-100)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="swatch" style={{ background: r.couleur, width: 12, height: 12, borderRadius: 3 }}></span>
            <b style={{ fontSize: 13 }}>{r.code}</b>
          </div>
          <div className="bar-track" style={{ height: 12, position: "relative" }}>
            <div className="bar-fill" style={{ width: (r.ap * 100) + "%", background: r.couleur }} />
            <span style={{ position: "absolute", right: 8, top: -2, fontSize: 11, fontWeight: 700, color: r.ap > 0.15 ? "white" : "var(--ap-black)" }}>{fmtPct(r.ap, 1)}</span>
          </div>
          <div className="bar-track" style={{ height: 12, position: "relative", marginLeft: 12 }}>
            <div className="bar-fill" style={{ width: (r.bp * 100) + "%", background: r.couleur }} />
            <span style={{ position: "absolute", right: 8, top: -2, fontSize: 11, fontWeight: 700, color: r.bp > 0.15 ? "white" : "var(--ap-black)" }}>{fmtPct(r.bp, 1)}</span>
          </div>
          <div style={{ textAlign: "right", fontSize: 13, fontWeight: 800, fontVariantNumeric: "tabular-nums",
                       color: r.delta > 0 ? "var(--ok)" : r.delta < 0 ? "var(--danger)" : "var(--fg-4)" }}>
            {r.delta > 0 ? "+" : ""}{(r.delta * 100).toFixed(1).replace(".", ",")} pt
          </div>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { PageComparer });
