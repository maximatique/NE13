/* Page Détail — fiche complète d'une commune */

function PageCommune({ id, year, setYear, playing, setPlaying, push }) {
  const c = D.BY_ID[id];
  if (!c) return (
    <div className="container">
      <h1 className="page-title">Commune introuvable</h1>
      <p>L'identifiant <code>{id}</code> ne correspond à aucune commune connue.</p>
      <a href="#/carte" onClick={(e) => { e.preventDefault(); push("carte"); }}>← Retour à la carte</a>
    </div>
  );
  const s = c.scrutins[year];
  const all = D.YEARS.map(y => ({ y, agg: c.scrutins[y] }));
  const winner = s.listes[0];
  const deptAgg = D.aggregate(year);
  const deptShare = c.elusLocaux / deptAgg.totalGE;
  const circo = D.CIRCONSCRIPTIONS.find(x => x.num === c.circo);
  const circo2 = c.circo2 ? D.CIRCONSCRIPTIONS.find(x => x.num === c.circo2) : null;
  const adherents = c.adherents || [];

  return (
    <div className="container">
      <div style={{ marginBottom: 14, fontSize: 13 }}>
        <a href="#/accueil" onClick={(e) => { e.preventDefault(); push("accueil"); }} style={{ color: "var(--fg-4)" }}>Accueil</a>
        <span style={{ color: "var(--fg-4)", margin: "0 8px" }}>›</span>
        <a href="#/carte" onClick={(e) => { e.preventDefault(); push("carte"); }} style={{ color: "var(--fg-4)" }}>Carte</a>
        <span style={{ color: "var(--fg-4)", margin: "0 8px" }}>›</span>
        <span style={{ color: "var(--ap-black)", fontWeight: 600 }}>{c.name}</span>
      </div>

      <div className="detail-hero">
        <div className="hero-content">
          <div className="crumb">Bouches-du-Rhône · {c.epciLong} · INSEE {c.insee}</div>
          <h1>{c.name}</h1>
          <div className="meta">
            <span><b>{fmt(c.population)}</b> habitants</span>
            <span><b>{fmt(c.electeurs)}</b> électeurs</span>
            <span><b>{fmt(c.elusLocaux)}</b> élus locaux désignés au scrutin sénatorial</span>
            <span>Soit <b>{fmtPct(deptShare, 1)}</b> du collège départemental</span>
          </div>
          {circo && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
              <span className="circo-pill">
                <span className="num" style={{ background: circo.color }}>{circo.num}</span>
                <span><b>{circo.name}</b> · {circo.sub}</span>
              </span>
              {circo2 && (
                <span className="circo-pill">
                  <span className="num" style={{ background: circo2.color }}>{circo2.num}</span>
                  <span>Secondaire · <b>{circo2.name}</b></span>
                </span>
              )}
              <span className="circo-pill">
                <span className="num" style={{ background: "var(--ap-orange)" }}>NE</span>
                <span><b>{adherents.length}</b> adhérent{adherents.length > 1 ? "s" : ""} NE13</span>
              </span>
            </div>
          )}
        </div>
      </div>

      <YearScrubber year={year} setYear={setYear} playing={playing} setPlaying={setPlaying} />

      <div className="stat-tiles">
        <StatTile lbl="Population" val={fmt(c.population)} sub={"≈ " + fmt(Math.round(c.population / 1000)) + " k habitants"} icon="users" />
        <StatTile lbl="Électeurs inscrits" val={fmt(c.electeurs)} sub={fmtPct(c.electeurs / c.population, 0) + " de la population"} icon="vote" />
        <StatTile lbl="Élus locaux (grands électeurs)" val={fmt(c.elusLocaux)} sub={"Pèse " + fmtPct(deptShare, 2) + " du collège"} icon="seat" highlight />
      </div>

      <div className="detail-grid">
        <div className="card elev">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
            <h3 className="card-title">Résultats détaillés · scrutin {year}</h3>
            <span style={{ fontSize: 12, color: "var(--fg-4)", fontWeight: 600 }}>
              Participation {fmtPct(s.participation, 1)} · {fmt(s.votants)}/{fmt(s.inscrits)}
            </span>
          </div>
          <ResultBars listes={s.listes} />
          <div className="hr"></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            <Mini lbl="Inscrits" val={fmt(s.inscrits)} />
            <Mini lbl="Votants" val={fmt(s.votants)} />
            <Mini lbl="Blancs" val={fmt(s.blancs)} />
            <Mini lbl="Nuls" val={fmt(s.nuls)} />
          </div>
        </div>

        <div className="card elev">
          <h3 className="card-title">Maire élu en 2026</h3>
          {c.maire ? (
            <div style={{ background: "var(--ap-black)", color: "white", borderRadius: 12, padding: 22, marginBottom: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.85, letterSpacing: "0.08em", textTransform: "uppercase" }}>Maire (mandat 2026‑2032)</div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 26, lineHeight: 1.1, margin: "6px 0", letterSpacing: "-0.02em" }}>{c.maire}</div>
              <div style={{ display: "inline-block", marginTop: 6, padding: "3px 10px", background: "rgba(255,255,255,.16)", borderRadius: 999, fontSize: 12, fontWeight: 700, letterSpacing: "0.04em" }}>
                {c.parti || "Étiquette à préciser"}
              </div>
              {c.tour && (
                <div style={{ fontSize: 12, opacity: 0.85, marginTop: 10 }}>
                  Élu au <b>{c.tour}</b>{c.tetes2nd && c.tour === "2nd tour" ? " · listes en présence : " + c.tetes2nd : ""}
                </div>
              )}
            </div>
          ) : (
            <div style={{ background: "var(--ap-gray-100)", color: "var(--fg-3)", borderRadius: 12, padding: 22, marginBottom: 14, fontStyle: "italic" }}>
              Maire à préciser — donnée à compléter par la cellule pilotage.
            </div>
          )}
          <div style={{ fontSize: 13, color: "var(--fg-3)", lineHeight: 1.55 }}>
            <b style={{ color: "var(--ap-black)" }}>{fmt(c.elusLocaux)}</b> grands électeurs sont désignés par le conseil municipal de {c.name} pour participer au scrutin sénatorial.
          </div>
        </div>
      </div>

      <div style={{ marginTop: 22 }} className="card elev">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
          <h3 className="card-title">Historique des scrutins sénatoriaux</h3>
          <span style={{ fontSize: 12, color: "var(--fg-4)", fontWeight: 600 }}>Stack 100 %, par scrutin</span>
        </div>
        <div className="histo">
          {all.map(({ y, agg }) => {
            const total = agg.listes.reduce((s, l) => s + l.voix, 0);
            const w = agg.listes[0];
            return (
              <div key={y} className="col" onClick={() => setYear(y)} style={{ cursor: "pointer", opacity: y === year ? 1 : 0.85 }}>
                <div className="stack" style={{ outline: y === year ? "2px solid var(--ap-orange)" : "none", outlineOffset: 2 }}>
                  {agg.listes.slice().reverse().map(l => (
                    <div key={l.code} className="seg"
                         style={{ height: ((l.voix / total) * 100) + "%", background: l.couleur }}
                         title={`${l.code} — ${fmtPct(l.pct, 1)}`}></div>
                  ))}
                </div>
                <div className="yr">{y}{y > 2025 && <span style={{ color: "var(--ap-orange)", fontStyle: "italic" }}> · proj.</span>}</div>
                <div className="winner" style={{ background: w.couleur }}>{w.code} · {fmtPct(w.pct, 0)}</div>
                <div style={{ fontSize: 11, color: "var(--fg-4)", fontWeight: 600 }}>Particip. {fmtPct(agg.participation, 0)}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <div className="card elev">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
            <h3 className="card-title">Adhérents NE13 · {c.name}</h3>
            <span style={{ fontSize: 12, color: "var(--fg-4)", fontWeight: 600 }}>
              {adherents.length} contact{adherents.length > 1 ? "s" : ""}
            </span>
          </div>
          {adherents.length === 0 ? (
            <div className="adh-empty">
              Aucun adhérent Nouvelle Énergie 13 rattaché à cette commune.
              <div style={{ fontSize: 11, marginTop: 6, color: "var(--fg-4)" }}>
                Cellule territoriale à activer · contacter le référent EPCI
              </div>
            </div>
          ) : (
            <div className="adh-list">
              {adherents.map((a, i) => {
                const initials = (a.nom || "").split(/\s+/).slice(0, 2).map(w => w[0] || "").join("").toUpperCase() || "?";
                return (
                  <div className="adh-row" key={i}>
                    <div className="adh-avatar">{initials}</div>
                    <div>
                      <div className="adh-name">{a.nom}</div>
                      <div className="adh-meta">
                        {a.tags || "Adhérent"}
                        {a.annee && <span> · adh. {a.annee}</span>}
                      </div>
                    </div>
                    <div className="adh-contact rgpd">
                      <span className="rgpd-mask" title="Donnée masquée — RGPD">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                        Coordonnées masquées
                      </span>
                      <span style={{ fontSize: 10, color: "var(--fg-4)" }}>RGPD · accès référent</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <div className="card elev">
          <h3 className="card-title">Composition du conseil municipal</h3>
          <p style={{ fontSize: 13, color: "var(--fg-3)", marginBottom: 12 }}>
            La répartition des sièges au conseil municipal détermine le nombre de délégués
            au scrutin sénatorial — soit <b>{fmt(c.elusLocaux)}</b> grands électeurs pour {c.name}.
          </p>
          <SeatsViz commune={c} />
        </div>
      </div>

      <div style={{ marginTop: 22 }} className="card elev">
        <h3 className="card-title">Comparaison avec le département</h3>
        <CompareList commune={c} year={year} deptAgg={deptAgg} />
      </div>

      <div style={{ marginTop: 22, textAlign: "center" }}>
        <button onClick={() => push("comparer/" + c.id)}
                style={{ padding: "12px 24px", border: "none", borderRadius: 10,
                         background: "var(--ap-black)", color: "white", fontWeight: 700, fontSize: 14, cursor: "pointer",
                         marginRight: 10, fontFamily: "var(--font-body)" }}>
          Comparer {c.name} avec une autre commune →
        </button>
        <button onClick={() => push("carte")}
                style={{ padding: "12px 24px", border: "1px solid var(--border-strong)", borderRadius: 10,
                         background: "white", color: "var(--ap-black)", fontWeight: 700, fontSize: 14, cursor: "pointer",
                         fontFamily: "var(--font-body)" }}>
          ← Retour à la carte
        </button>
      </div>
    </div>
  );
}

function StatTile({ lbl, val, sub, icon, highlight }) {
  return (
    <div className="stat-tile" style={highlight ? { borderColor: "var(--ap-orange)", borderWidth: 2 } : {}}>
      <div className="icon">
        {icon === "users" && <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" /></svg>}
        {icon === "vote" && <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5l7 7-7 7" /></svg>}
        {icon === "seat" && <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="10" width="16" height="8" rx="1" /><path d="M6 10V6h12v4" /></svg>}
      </div>
      <div className="lbl">{lbl}</div>
      <div className="val">{val}</div>
      {sub && <div className="sub">{sub}</div>}
    </div>
  );
}
function Mini({ lbl, val }) {
  return (
    <div style={{ background: "var(--ap-gray-50)", borderRadius: 8, padding: "10px 12px" }}>
      <div style={{ fontSize: 11, color: "var(--fg-4)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>{lbl}</div>
      <div style={{ fontSize: 18, fontWeight: 800, color: "var(--ap-black)", fontFamily: "var(--font-display)", letterSpacing: "-0.01em" }}>{val}</div>
    </div>
  );
}
function CompareList({ commune, year, deptAgg }) {
  const s = commune.scrutins[year];
  const rows = s.listes.map(l => {
    const dl = deptAgg.listes.find(x => x.code === l.code);
    const delta = l.pct - (dl?.pct || 0);
    return { ...l, deptPct: dl?.pct || 0, delta };
  });
  return (
    <div className="bar-list" style={{ gap: 10 }}>
      {rows.slice(0, 5).map(r => (
        <div key={r.code} style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", alignItems: "center", gap: 12 }}>
          <span className="lbl" style={{ fontSize: 13, fontWeight: 700, color: "var(--ap-black)", display: "flex", alignItems: "center", gap: 6 }}>
            <span className="swatch" style={{ background: r.couleur, width: 10, height: 10, borderRadius: 2 }}></span>{r.code}
          </span>
          <div style={{ height: 14, background: "var(--ap-gray-100)", borderRadius: 999, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, width: r.deptPct * 100 * 1.6 + "%", background: "var(--ap-gray-300)", opacity: 0.6 }}></div>
            <div style={{ position: "absolute", inset: 0, width: r.pct * 100 * 1.6 + "%", background: r.couleur }}></div>
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: r.delta > 0 ? "var(--ok)" : (r.delta < -0.005 ? "var(--danger)" : "var(--fg-4)"), minWidth: 70, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
            {r.delta > 0 ? "+" : ""}{(r.delta * 100).toFixed(1).replace(".", ",")} pt
          </span>
        </div>
      ))}
      <div style={{ fontSize: 11, color: "var(--fg-4)", marginTop: 8, display: "flex", gap: 14 }}>
        <span><span className="dot" style={{ background: "var(--ap-orange)" }}></span> {commune.name}</span>
        <span><span className="dot" style={{ background: "var(--ap-gray-300)" }}></span> Département</span>
      </div>
    </div>
  );
}
function SeatsViz({ commune }) {
  // arc pattern for council seats
  const total = commune.elusLocaux > 80 ? 80 : commune.elusLocaux; // cap
  const seats = Array.from({ length: total });
  const cm = commune.scrutins[2020].listes;
  const counts = cm.map(l => Math.round(total * l.pct));
  const flat = [];
  cm.forEach((l, i) => { for (let k = 0; k < counts[i]; k++) flat.push(l); });
  // pad if rounding shorted
  while (flat.length < total) flat.push(cm[0]);

  const cols = 16;
  const rows = Math.ceil(total / cols);
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 4, padding: "6px 0" }}>
        {seats.map((_, i) => (
          <div key={i} style={{ width: "100%", aspectRatio: "1/1", background: flat[i]?.couleur || "var(--ap-gray-300)", borderRadius: 3 }}></div>
        ))}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12, fontSize: 12 }}>
        {cm.slice(0, 5).map(l => (
          <span key={l.code} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
            <span style={{ width: 10, height: 10, background: l.couleur, borderRadius: 2 }}></span>
            <b>{l.code}</b>
            <span style={{ color: "var(--fg-4)" }}>{Math.round(l.pct * total)}</span>
          </span>
        ))}
      </div>
      {commune.elusLocaux > 80 && (
        <div style={{ fontSize: 11, color: "var(--fg-4)", marginTop: 8 }}>
          Affichage limité à 80 sièges sur les {fmt(commune.elusLocaux)} grands électeurs effectifs.
        </div>
      )}
    </div>
  );
}

Object.assign(window, { PageCommune });
