/* Carte interactive — dot map des communes des Bouches-du-Rhône.
   Le département est représenté avec une silhouette stylisée (côte
   méditerranéenne au sud, Rhône à l'ouest, Durance en diagonale NE→SW)
   et chaque commune apparaît comme un cercle positionné sur ses coords
   approximatives, dimensionné par population et coloré par la métrique
   sélectionnée. */

const W = 1100, H = 720;
function px(x) { return 60 + x * (W - 120); }
function py(y) { return 60 + y * (H - 120); }

// ---- Convex hull (Andrew's monotone chain) over commune dot positions ----
function convexHull(points) {
  const pts = points.slice().sort((a, b) => a.x - b.x || a.y - b.y);
  if (pts.length < 2) return pts;
  const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lower = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  upper.pop(); lower.pop();
  return lower.concat(upper);
}
// Inflate hull around its centroid by a constant pixel padding
function inflateHull(hull, pad) {
  if (hull.length === 0) return hull;
  const cx = hull.reduce((s, p) => s + p.x, 0) / hull.length;
  const cy = hull.reduce((s, p) => s + p.y, 0) / hull.length;
  return hull.map(p => {
    const dx = p.x - cx, dy = p.y - cy;
    const d = Math.hypot(dx, dy) || 1;
    return { x: p.x + dx / d * pad, y: p.y + dy / d * pad };
  });
}
// Smooth a polygon into a Catmull-Rom-ish path
function smoothPath(pts) {
  if (pts.length === 0) return "";
  if (pts.length < 3) return "M " + pts.map(p => `${p.x} ${p.y}`).join(" L ");
  const pts2 = pts.concat([pts[0]]);
  let d = `M ${pts2[0].x} ${pts2[0].y}`;
  for (let i = 0; i < pts2.length - 1; i++) {
    const p0 = pts2[(i - 1 + pts2.length) % pts2.length];
    const p1 = pts2[i];
    const p2 = pts2[(i + 1) % pts2.length];
    const p3 = pts2[(i + 2) % pts2.length];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
  }
  return d + " Z";
}
// Build region geometry per circonscription, memo-cached
let _circoGeomCache = null;
function getCircoGeometries() {
  if (_circoGeomCache) return _circoGeomCache;
  const out = [];
  for (const circo of D.CIRCONSCRIPTIONS) {
    const list = D.BY_CIRCO[circo.num] || [];
    if (list.length === 0) continue;
    const pts = list.map(c => ({ x: px(c.x), y: py(c.y), id: c.id }));
    const hull = convexHull(pts);
    const inflated = inflateHull(hull, 22);
    const cx = inflated.reduce((s, p) => s + p.x, 0) / inflated.length;
    const cy = inflated.reduce((s, p) => s + p.y, 0) / inflated.length;
    out.push({ ...circo, path: smoothPath(inflated), cx, cy, count: list.length });
  }
  _circoGeomCache = out;
  return out;
}

function PageCarte({ year, setYear, playing, setPlaying, tweaks, push, selected, setSelected }) {
  const [hover, setHover] = useState(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hoverCirco, setHoverCirco] = useState(null);
  const [selectedCirco, setSelectedCirco] = useState(null);
  const circoGeoms = useMemo(() => getCircoGeometries(), []);

  const onEnter = (c, e) => {
    setHover(c);
    setMouse({ x: e.clientX, y: e.clientY });
  };
  const onMove = (e) => setMouse({ x: e.clientX, y: e.clientY });
  const onLeave = () => setHover(null);

  // Filter by metric
  const sortedByMetric = useMemo(() =>
    [...D.COMMUNES].sort((a, b) => a[tweaks.metric] - b[tweaks.metric]),
  [tweaks.metric]);

  const showLabel = (c) => {
    if (tweaks.showLabels === "aucune") return false;
    if (tweaks.showLabels === "toutes") return true;
    return c.population >= 13000 || c.weight >= 0.7;
  };

  const sel = selected ? D.BY_ID[selected] : null;
  const aggregat = useMemo(() => D.aggregate(year), [year]);
  const circoSel = selectedCirco ? D.CIRCONSCRIPTIONS.find(x => x.num === selectedCirco) : null;
  const circoAgg = useMemo(() => selectedCirco ? D.aggregateCirco(selectedCirco, year) : null, [selectedCirco, year]);

  return (
    <div className="container">
      <div className="eyebrow-orange">Cartographie</div>
      <h1 className={"page-title" + (year === 2026 ? " blink-2026" : "")}>Sénatoriales 2008 → 2026</h1>
      <p className="page-sub">119 communes des Bouches-du-Rhône. Survolez pour un aperçu, cliquez pour ouvrir la fiche détaillée. Faites défiler les scrutins pour observer l'évolution de la composition du collège électoral et des résultats par liste.</p>

      <YearScrubber year={year} setYear={setYear} playing={playing} setPlaying={setPlaying} />

      <div className="map-wrap">
        <div className="map-card" onMouseMove={onMove}>
          <div className="map-toolbar">
            <span className="tb-chip on">{D.COMMUNES.length} communes</span>
            <span className="tb-chip">EPCI : Métropole AMP, ACCM, Terre de Provence</span>
          </div>

          <svg className="map-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" onMouseLeave={onLeave}>
            <defs>
              <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="6" stroke="#D5E8EA" strokeWidth="1.5" />
              </pattern>
            </defs>

            {/* Compass */}
            <g transform={`translate(${W - 80}, 80)`} fontFamily="var(--font-body)" fontSize="10" fontWeight="700">
              <circle r="22" fill="white" stroke="#D2D2D1" />
              <path d="M0,-16 L4,0 L0,4 L-4,0 Z" fill="#FF6900" />
              <text textAnchor="middle" y="-26" fill="#575252">N</text>
            </g>

            {/* Region label */}
            <text x="40" y="36" fontFamily="var(--font-display)" fontSize="13" fontWeight="800" fill="#9A9A99" letterSpacing="0.16em">BOUCHES‑DU‑RHÔNE · 13</text>

            {/* Sea (south of dept) */}
            <path
              className="water-fill"
              d={`
                M ${px(0)} ${py(0.86)}
                Q ${px(0.05)} ${py(0.94)}, ${px(0.18)} ${py(0.95)}
                Q ${px(0.32)} ${py(0.94)}, ${px(0.42)} ${py(0.88)}
                Q ${px(0.50)} ${py(0.92)}, ${px(0.60)} ${py(0.93)}
                Q ${px(0.72)} ${py(0.94)}, ${px(0.82)} ${py(0.92)}
                Q ${px(0.92)} ${py(0.94)}, ${px(1)} ${py(0.92)}
                L ${px(1)} ${py(1)}
                L ${px(0)} ${py(1)}
                Z
              `}
            />
            <text x={px(0.2)} y={py(0.97)} fontFamily="var(--font-body)" fontWeight="700" fontSize="11" fill="#369CA1" letterSpacing="0.10em">MER MÉDITERRANÉE</text>
            <text x={px(0.7)} y={py(0.99)} fontFamily="var(--font-body)" fontWeight="700" fontSize="10" fill="#369CA1" letterSpacing="0.10em">GOLFE DU LION</text>

            {/* Étang de Berre */}
            <ellipse cx={px(0.42)} cy={py(0.62)} rx={px(0.07) - px(0)} ry={py(0.05) - py(0)} fill="#EAF4F5" stroke="#B8D8DA" />
            <text x={px(0.42)} y={py(0.63)} textAnchor="middle" fontFamily="var(--font-body)" fontSize="10" fill="#369CA1" letterSpacing="0.06em">Étang de Berre</text>

            {/* Camargue / delta du Rhône */}
            <path
              fill="url(#hatch)"
              opacity="0.6"
              d={`
                M ${px(0.05)} ${py(0.50)}
                L ${px(0.20)} ${py(0.55)}
                L ${px(0.20)} ${py(0.85)}
                L ${px(0.04)} ${py(0.86)}
                Z
              `}
            />
            <text x={px(0.10)} y={py(0.7)} fontFamily="var(--font-display)" fontSize="14" fontWeight="800" fill="#9A9A99" letterSpacing="0.06em" opacity="0.7">CAMARGUE</text>

            {/* Rhône */}
            <path className="river-line"
              d={`M ${px(0.07)} ${py(0.10)} Q ${px(0.10)} ${py(0.30)}, ${px(0.13)} ${py(0.50)} Q ${px(0.10)} ${py(0.65)}, ${px(0.06)} ${py(0.85)}`} />
            <text x={px(0.04)} y={py(0.30)} fontFamily="var(--font-body)" fontSize="10" fill="#369CA1" letterSpacing="0.10em">Rhône</text>

            {/* Durance */}
            <path className="river-line"
              d={`M ${px(0.85)} ${py(0.20)} Q ${px(0.60)} ${py(0.32)}, ${px(0.42)} ${py(0.40)} Q ${px(0.30)} ${py(0.42)}, ${px(0.13)} ${py(0.46)}`} />
            <text x={px(0.65)} y={py(0.30)} fontFamily="var(--font-body)" fontSize="10" fill="#369CA1" letterSpacing="0.10em">Durance</text>

            {/* Voisins (labels seulement) */}
            <text x={px(0.02)} y={py(0.08)} fontFamily="var(--font-body)" fontWeight="700" fontSize="11" fill="#9A9A99" letterSpacing="0.16em">GARD</text>
            <text x={px(0.55)} y={py(0.04)} fontFamily="var(--font-body)" fontWeight="700" fontSize="11" fill="#9A9A99" letterSpacing="0.16em">VAUCLUSE</text>
            <text x={px(0.95)} y={py(0.4)} textAnchor="end" fontFamily="var(--font-body)" fontWeight="700" fontSize="11" fill="#9A9A99" letterSpacing="0.16em">VAR</text>

            {/* Ste-Victoire (relief abstrait) */}
            <path d={`M ${px(0.66)} ${py(0.40)} L ${px(0.72)} ${py(0.36)} L ${px(0.78)} ${py(0.40)} L ${px(0.82)} ${py(0.38)}`} stroke="#9A9A99" strokeWidth="1" fill="none" strokeDasharray="3 3" />
            <text x={px(0.74)} y={py(0.34)} textAnchor="middle" fontFamily="var(--font-body)" fontSize="9" fontWeight="700" fill="#9A9A99">▲ Ste-Victoire</text>

            {/* Circonscriptions overlay */}
            {tweaks.showCircos !== "off" && (
              <g className="circo-layer">
                {circoGeoms.map(g => {
                  const isSel = selectedCirco === g.num;
                  const isHov = hoverCirco === g.num;
                  return (
                    <path key={g.num}
                      d={g.path}
                      className={"circo-region " + (isSel ? "selected" : "")}
                      fill={g.color}
                      stroke={g.color}
                      style={{ fillOpacity: isSel ? 0.32 : (isHov ? 0.24 : 0.10) }}
                      onMouseEnter={() => setHoverCirco(g.num)}
                      onMouseLeave={() => setHoverCirco(null)}
                      onClick={(e) => { e.stopPropagation(); setSelectedCirco(selectedCirco === g.num ? null : g.num); }}
                    />
                  );
                })}
                {tweaks.showCircos === "labels" && circoGeoms.map(g => (
                  <g key={"lbl-" + g.num} pointerEvents="none">
                    <circle cx={g.cx} cy={g.cy} r="13" fill={g.color} className="circo-num-bg" />
                    <text x={g.cx} y={g.cy + 4} textAnchor="middle" className="circo-num-badge">{g.num}</text>
                    <text x={g.cx} y={g.cy + 26} textAnchor="middle" className="circo-label" fill="#1A1A19">{g.name.replace(/^Marseille — /, "Mars. ")}</text>
                  </g>
                ))}
              </g>
            )}

            {/* Communes — sorted ascending so larger dots paint on top */}
            {sortedByMetric.map(c => {
              const r = dotRadius(c, tweaks.metric, tweaks.dotSizing === "uniforme" ? "uniforme" : (tweaks.dotSizing === "metric" ? "metric" : "population"));
              const fill = metricColor(c, tweaks.metric, tweaks.palette);
              const isSel = selected === c.id;
              return (
                <g key={c.id}>
                  <circle
                    cx={px(c.x)} cy={py(c.y)} r={r}
                    fill={fill}
                    stroke="white"
                    strokeWidth="1.5"
                    className={"commune-dot " + (isSel ? "selected" : "")}
                    onMouseEnter={(e) => onEnter(c, e)}
                    onClick={() => setSelected(c.id)}
                  />
                </g>
              );
            })}
            {/* Labels (above dots) */}
            {D.COMMUNES.filter(showLabel).map(c => (
              <text key={c.id} className="commune-label"
                    x={px(c.x)} y={py(c.y) - dotRadius(c, tweaks.metric, tweaks.dotSizing === "uniforme" ? "uniforme" : (tweaks.dotSizing === "metric" ? "metric" : "population")) - 4}
                    textAnchor="middle">{c.name}</text>
            ))}
          </svg>

          <Legend tweaks={tweaks} />
        </div>

        {/* Side panel */}
        <div className="side">
          {sel ? (
            <CommuneCard commune={sel} year={year} push={push} onClose={() => setSelected(null)} />
          ) : circoSel ? (
            <CircoCard circo={circoSel} year={year} agg={circoAgg} onClose={() => setSelectedCirco(null)} />
          ) : (
            <DepartmentCard year={year} agg={aggregat} />
          )}
          <TopList year={year} push={push} />
        </div>
      </div>

      {/* Tooltip */}
      {hover && (
        <div className="tip" style={{ left: mouse.x, top: mouse.y }}>
          <div className="nm">{hover.name}</div>
          <div className="stat"><span>Habitants</span><b>{fmt(hover.population)}</b></div>
          <div className="stat"><span>Électeurs</span><b>{fmt(hover.electeurs)}</b></div>
          <div className="stat"><span>Élus locaux</span><b>{fmt(hover.elusLocaux)}</b></div>
          <div className="stat" style={{ marginTop: 6, paddingTop: 6, borderTop: "1px solid rgba(255,255,255,.18)" }}>
            <span>Maire élu 2026</span>
            <b style={{ color: "white" }}>{hover.maire || "à préciser"}{hover.parti ? " · " + hover.parti : ""}</b>
          </div>
        </div>
      )}
    </div>
  );
}

function Legend({ tweaks }) {
  const labels = {
    elusLocaux: "Élus locaux (grands électeurs)",
    population: "Population",
    electeurs: "Électeurs inscrits",
  };
  return (
    <div className="legend">
      <div className="head">{labels[tweaks.metric] || "Métrique"}</div>
      {tweaks.palette === "politique" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ fontSize: 11, color: "#575252" }}>Couleur = liste arrivée en tête au scrutin sélectionné</div>
          <div style={{ display: "flex", gap: 6, marginTop: 4, flexWrap: "wrap" }}>
            {["#1F77B4", "#E25A5A", "#B5201F", "#3B3B82", "#F4A261", "#3FA34D"].map((c, i) => (
              <span key={i} style={{ width: 12, height: 12, background: c, borderRadius: 2 }}></span>
            ))}
          </div>
          <div style={{ fontSize: 10, color: "#9A9A99", marginTop: 2 }}>Taille du cercle ∝ population</div>
        </div>
      ) : (
        <div className="scale">
          <span className="l">faible</span>
          <span className="stop" style={{ background: tweaks.palette === "daltonien" ? "#F1F4F9" : "#FFE9D6" }}></span>
          <span className="stop" style={{ background: tweaks.palette === "daltonien" ? "#7CA5C9" : "#FF944B" }}></span>
          <span className="stop" style={{ background: tweaks.palette === "daltonien" ? "#1F77B4" : "#D55400" }}></span>
          <span className="l">élevé</span>
        </div>
      )}
    </div>
  );
}

function DepartmentCard({ year, agg }) {
  return (
    <div className="side-card">
      <div className="eyebrow-orange">Département · {year}</div>
      <h3>Bouches-du-Rhône</h3>
      <div className="kpi-row">
        <div className="mini">
          <div className="lbl">Grands électeurs</div>
          <div className="val">{fmt(agg.totalGE)}</div>
        </div>
        <div className="mini">
          <div className="lbl">Participation</div>
          <div className="val">{fmtPct(agg.participation, 1)}</div>
        </div>
      </div>
      <div className="bar-list">
        {agg.listes.map(l => (
          <div key={l.code} className="bar-row">
            <div className="top">
              <span className="lbl"><span className="swatch" style={{ background: l.couleur }}></span>{l.code} · {l.nom.replace(/^Liste /, "")}</span>
              <span className="pct">{fmtPct(l.pct, 1)}</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: (l.pct * 100) + "%", background: l.couleur }} />
            </div>
          </div>
        ))}
      </div>
      <div className="hr"></div>
      <div style={{ fontSize: 12, color: "var(--fg-4)", lineHeight: 1.5 }}>
        Sénatoriales en série 2 — renouvellement par moitié du Sénat. Bouches-du-Rhône élit <b style={{color:"var(--ap-black)"}}>8 sénateurs</b> au scrutin de liste à la proportionnelle.
      </div>
    </div>
  );
}

function CommuneCard({ commune, year, push, onClose }) {
  const s = commune.scrutins[year];
  return (
    <div className="side-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div className="eyebrow-orange">{commune.epciLong} · {commune.insee}</div>
          <h3>{commune.name}</h3>
        </div>
        <button onClick={onClose} style={{ border: "none", background: "var(--ap-gray-100)", borderRadius: 6, width: 26, height: 26, cursor: "pointer", color: "var(--fg-3)" }}>×</button>
      </div>
      <div className="kpi-row">
        <div className="mini">
          <div className="lbl">Population</div>
          <div className="val">{fmt(commune.population)}</div>
        </div>
        <div className="mini">
          <div className="lbl">Électeurs</div>
          <div className="val">{fmt(commune.electeurs)}</div>
        </div>
        <div className="mini">
          <div className="lbl">Élus locaux</div>
          <div className="val">{fmt(commune.elusLocaux)}</div>
        </div>
        <div className="mini">
          <div className="lbl">Participation {year}</div>
          <div className="val">{fmtPct(s.participation, 0)}</div>
        </div>
      </div>
      <div className="bar-list">
        {s.listes.slice(0, 5).map(l => (
          <div key={l.code} className="bar-row">
            <div className="top">
              <span className="lbl"><span className="swatch" style={{ background: l.couleur }}></span>{l.code}</span>
              <span className="pct">{fmtPct(l.pct, 1)} · {l.voix} voix</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: (l.pct * 100) + "%", background: l.couleur }} />
            </div>
          </div>
        ))}
      </div>
      <div className="hr"></div>
      <button onClick={() => push("commune/" + commune.id)}
              style={{ width: "100%", padding: "10px 12px", border: "none", borderRadius: 8,
                       background: "var(--ap-black)", color: "white", fontWeight: 700, fontSize: 13, cursor: "pointer",
                       fontFamily: "var(--font-body)" }}>
        Ouvrir la fiche complète →
      </button>
    </div>
  );
}

function CircoCard({ circo, year, agg, onClose }) {
  return (
    <div className="side-card" style={{ borderLeft: `4px solid ${circo.color}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div className="eyebrow-orange">Circonscription #{circo.num}</div>
          <h3>{circo.name}</h3>
          <div style={{ fontSize: 12, color: "var(--fg-4)", marginTop: 2 }}>{circo.sub}</div>
        </div>
        <button onClick={onClose} style={{ border: "none", background: "var(--ap-gray-100)", borderRadius: 6, width: 26, height: 26, cursor: "pointer", color: "var(--fg-3)" }}>×</button>
      </div>
      <div className="kpi-row">
        <div className="mini"><div className="lbl">Communes</div><div className="val">{agg.nbCommunes}</div></div>
        <div className="mini"><div className="lbl">Population</div><div className="val">{fmt(agg.population)}</div></div>
        <div className="mini"><div className="lbl">Électeurs</div><div className="val">{fmt(agg.electeurs)}</div></div>
        <div className="mini"><div className="lbl">Grands élect.</div><div className="val" style={{ color: circo.color }}>{fmt(agg.elusLocaux)}</div></div>
      </div>
      <div className="bar-list">
        {agg.listes.map(l => (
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
      <div className="hr"></div>
      <div style={{ fontSize: 12, color: "var(--fg-4)", lineHeight: 1.5 }}>
        Référent NE13 sur cette circonscription : <b style={{ color: "var(--ap-black)" }}>{circo.referent || "à désigner"}</b>
      </div>
    </div>
  );
}

function TopList({ year, push }) {
  const top = useMemo(() => [...D.COMMUNES].sort((a, b) => b.elusLocaux - a.elusLocaux).slice(0, 6), []);
  return (
    <div className="side-card">
      <div className="eyebrow-orange">Top 6 · poids électoral</div>
      <h3 style={{ fontSize: 18 }}>Communes les plus pourvoyeuses de grands électeurs</h3>
      <table className="tbl">
        <thead>
          <tr>
            <th>Commune</th>
            <th style={{ textAlign: "right" }}>Élus</th>
            <th style={{ textAlign: "right" }}>Hab.</th>
          </tr>
        </thead>
        <tbody>
          {top.map(c => (
            <tr key={c.id} onClick={() => push("commune/" + c.id)} style={{ cursor: "pointer" }}>
              <td className="nm" style={{ color: "var(--ap-orange)" }}>{c.name} →</td>
              <td style={{ textAlign: "right" }} className="num">{fmt(c.elusLocaux)}</td>
              <td style={{ textAlign: "right" }} className="muted">{fmt(c.population)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

Object.assign(window, { PageCarte });
