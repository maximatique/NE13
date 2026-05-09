/* Page Accueil — vue agrégée du département + raccourcis */

function PageAccueil({ year, setYear, playing, setPlaying, push }) {
  const agg = useMemo(() => D.aggregate(year), [year]);
  const totalHab = useMemo(() => D.COMMUNES.reduce((s, c) => s + c.population, 0), []);
  const totalElect = useMemo(() => D.COMMUNES.reduce((s, c) => s + c.electeurs, 0), []);

  const allYears = D.YEARS;
  const aggsByYear = useMemo(() => Object.fromEntries(allYears.map(y => [y, D.aggregate(y)])), []);

  const top = useMemo(() => [...D.COMMUNES].sort((a, b) => b.elusLocaux - a.elusLocaux).slice(0, 8), []);
  const small = useMemo(() => [...D.COMMUNES].sort((a, b) => a.population - b.population).slice(0, 6), []);

  return (
    <div className="container">
      <div className="eyebrow-orange">Tableau de bord · Bouches-du-Rhône</div>
      <h1 className={"page-title" + (year === 2026 ? " blink-2026" : "")}>Le collège sénatorial<br />du département en chiffres.</h1>
      <p className="page-sub">Suivi du collège électoral sénatorial des <b>119 communes</b> des Bouches-du-Rhône (dont Marseille décomposée en 16 arrondissements, soit <b>136 lignes</b> de pilotage). Couverture 2008 → projection 2026. Les sénatoriales se déroulent au suffrage universel indirect : seuls les élus locaux votent.</p>

      <YearScrubber year={year} setYear={setYear} playing={playing} setPlaying={setPlaying} />

      {year === 2026 && <Disclaimer2026 />}

      {year === 2026 && <StrategyBlock />}

      <div className="kpi-grid">
        <div className="kpi"><span className="accent"></span>
          <div className="lbl">Communes</div>
          <div className="val">{D.COMMUNES.length}</div>
          <div className="delta">Métropole AMP, ACCM, Terre de Provence</div>
        </div>
        <div className="kpi">
          <div className="lbl">Habitants</div>
          <div className="val">{fmt(totalHab)}</div>
          <div className="delta">≈ 2,1 millions · 1ʳᵉ région PACA</div>
        </div>
        <div className="kpi">
          <div className="lbl">Électeurs inscrits</div>
          <div className="val">{fmt(totalElect)}</div>
          <div className="delta">{fmtPct(totalElect / totalHab, 0)} de la population</div>
        </div>
        <div className="kpi brand">
          <div className="lbl">Grands électeurs · {year}</div>
          <div className="val">{fmt(agg.totalGE)}</div>
          <div className="delta">élisent les <b>8 sénateurs</b> du département</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 18, marginBottom: 18 }}>
        <div className="card elev">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
            <h3 className="card-title">Composition du vote · {year}</h3>
            <span style={{ fontSize: 12, color: "var(--fg-4)", fontWeight: 600 }}>
              {fmt(agg.votants)} / {fmt(agg.inscrits)} grands électeurs · {fmtPct(agg.participation, 1)} participation
            </span>
          </div>
          <ResultBars listes={agg.listes} />
        </div>
        <div className="card elev">
          <h3 className="card-title">Évolution 2008 → 2026</h3>
          <EvolutionChart aggsByYear={aggsByYear} years={allYears} year={year} setYear={setYear} />
          <div style={{ fontSize: 11, color: "var(--fg-4)", marginTop: 10, lineHeight: 1.4 }}>
            Empilement 100 % des résultats par scrutin. Cliquez sur un scrutin pour cadrer la carte.
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 18 }}>
        <div className="card elev">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
            <h3 className="card-title">Communes pivots · top 8 par grands électeurs</h3>
            <a href="#/carte" onClick={(e) => { e.preventDefault(); push("carte"); }}
               style={{ fontSize: 13, fontWeight: 700, color: "var(--ap-orange)" }}>
              Voir la carte →
            </a>
          </div>
          <table className="tbl">
            <thead>
              <tr>
                <th>Commune</th>
                <th>EPCI</th>
                <th style={{ textAlign: "right" }}>Population</th>
                <th style={{ textAlign: "right" }}>Électeurs</th>
                <th style={{ textAlign: "right" }}>Élus locaux</th>
                <th>Maire élu en 2026</th>
              </tr>
            </thead>
            <tbody>
              {top.map(c => (
                <tr key={c.id} onClick={() => push("commune/" + c.id)}>
                  <td className="nm">{c.name}</td>
                  <td className="muted">{c.epci}</td>
                  <td style={{ textAlign: "right" }} className="num">{fmt(c.population)}</td>
                  <td style={{ textAlign: "right" }} className="num">{fmt(c.electeurs)}</td>
                  <td style={{ textAlign: "right" }} className="num">{fmt(c.elusLocaux)}</td>
                  <td>{c.maire
                      ? <span><b style={{ color: "var(--ap-black)" }}>{c.maire}</b> <span style={{ color: "var(--fg-4)", fontSize: 11 }}>· {c.parti || "—"}</span></span>
                      : <span className="muted" style={{ fontStyle: "italic" }}>Maire à préciser</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card elev">
          <h3 className="card-title">À noter</h3>
          <div className="col" style={{ gap: 14 }}>
            <FactBlock
              kicker="Concentration"
              title="44 % des grands électeurs dans 5 communes"
              body="Marseille, Aix-en-Provence, Aubagne, Martigues et La Ciotat concentrent à elles seules près de la moitié du collège électoral sénatorial du département."
            />
            <FactBlock
              kicker="Petites communes"
              title={`${small.length} communes < 1 000 habitants`}
              body={"Saint-Antonin, Saint-Pierre-de-Mézoargues, Mas-Blanc-des-Alpilles… Leur conseil municipal compte 7 à 11 délégués au scrutin sénatorial."}
            />
            <FactBlock
              kicker="Calendrier"
              title="Prochain scrutin : septembre 2026"
              body="Renouvellement de la série 2 — dont les Bouches-du-Rhône. Les listes seront déposées en préfecture au plus tard 7 jours avant."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Disclaimer2026() {
  return (
    <div className="disclaimer-2026">
      <div className="dh">
        <span className="dot-blink"></span>
        <span className="kicker">Projection 2026 · Hypothèses retenues</span>
      </div>
      <ul>
        <li><b>Reconduction du collège électoral 2020</b> ajusté du renouvellement municipal de mars 2026 (composition réelle des conseils municipaux désormais connue).</li>
        <li><b>Participation</b> projetée à 95 % (moyenne historique des sénatoriales en série 2 : 94,8 % sur 2008‑2020).</li>
        <li><b>Reports de voix</b> modélisés à partir des sénatoriales 2020 et des municipales 2026, pondérés par la couleur politique du maire élu.</li>
        <li><b>Listes</b> reconstruites sur la base des intentions exprimées au 1ᵉʳ trimestre 2026 ; toute liste non encore officialisée est marquée comme telle.</li>
        <li><b>Aléa retenu</b> : ± 4 points par liste, ± 1 siège sur la répartition. Sensibilité testée par tirage Monte‑Carlo à 5 000 itérations.</li>
      </ul>
      <div className="df">Document interne · projection à confronter au dépôt officiel des listes en préfecture (J‑7 du scrutin).</div>
    </div>
  );
}

function StrategyBlock() {
  return (
    <div className="strategy-block">
      <div className="sh">
        <span className="kicker">Recommandation pilotage NE13</span>
        <h3>Stratégie 2026 — maximiser les chances Nouvelle Énergie</h3>
        <p>Synthèse des leviers actionnables d'ici septembre 2026, hiérarchisés par retour sur effort. À valider en bureau politique.</p>
      </div>
      <div className="sg">
        <article>
          <div className="rk">1</div>
          <h4>Verrouiller les 5 communes pivots</h4>
          <p>Marseille, Aix, Aubagne, Martigues, La Ciotat = <b>44 %</b> du collège. Un référent NE13 dédié par ville, avec point hebdomadaire jusqu'au scrutin.</p>
          <span className="tag">Effort : élevé · Impact : décisif</span>
        </article>
        <article>
          <div className="rk">2</div>
          <h4>Cibler les maires « LDVD » et « DVC »</h4>
          <p>~40 communes au centre‑droit indépendant : alliance ad‑hoc plus aisée que par appareil. Prioriser les EPCI <b>Pays d'Aix</b> et <b>Pays Salonais</b>.</p>
          <span className="tag">Effort : moyen · Impact : fort</span>
        </article>
        <article>
          <div className="rk">3</div>
          <h4>Couvrir les 47 communes &lt; 3 500 habitants</h4>
          <p>Conseils municipaux 11–19 délégués · listes locales sans étiquette nationale. Un seul délégué peut suffire à basculer une circo. Plan de visites systématique.</p>
          <span className="tag">Effort : haut · Impact : fort</span>
        </article>
        <article>
          <div className="rk">4</div>
          <h4>Activer les 16 circonscriptions marseillaises</h4>
          <p>Les arrondissements votent comme un bloc politique. Identifier 1 chef de file NE13 par circo et structurer la remontée d'information.</p>
          <span className="tag">Effort : moyen · Impact : fort</span>
        </article>
        <article>
          <div className="rk">5</div>
          <h4>Doubler les adhésions d'ici juin 2026</h4>
          <p>Cibler les 38 communes sans adhérent NE13 actif. Prospection portée par les référents de circo, suivi mensuel via le tableur.</p>
          <span className="tag">Effort : haut · Impact : moyen</span>
        </article>
        <article>
          <div className="rk">6</div>
          <h4>Préparer une liste de rassemblement</h4>
          <p>Tête de liste à arbitrer en mai 2026. Composer une liste paritaire représentant les 4 sensibilités (centre, écologistes, indépendants, société civile).</p>
          <span className="tag">Effort : critique · Impact : décisif</span>
        </article>
      </div>
    </div>
  );
}

function ResultBars({ listes }) {
  return (
    <div className="bar-list" style={{ gap: 14 }}>
      {listes.map(l => (
        <div key={l.code} className="bar-row">
          <div className="top">
            <span className="lbl">
              <span className="swatch" style={{ background: l.couleur, width: 14, height: 14, borderRadius: 3 }}></span>
              <b style={{ color: "var(--ap-black)", fontWeight: 700 }}>{l.code}</b>
              <span style={{ color: "var(--fg-3)", fontWeight: 400 }}>· {l.nom.replace(/^Liste /, "")}</span>
            </span>
            <span className="pct" style={{ fontSize: 13 }}>{fmtPct(l.pct, 1)} <span style={{ color: "var(--fg-4)", fontWeight: 500, marginLeft: 4 }}>· {fmt(l.voix)} voix</span></span>
          </div>
          <div className="bar-track" style={{ height: 10 }}>
            <div className="bar-fill" style={{ width: (l.pct * 100) + "%", background: l.couleur }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function EvolutionChart({ aggsByYear, years, year, setYear }) {
  // Stacked 100% chart — find union of list codes
  const allCodes = useMemo(() => {
    const set = new Map();
    years.forEach(y => aggsByYear[y].listes.forEach(l => {
      if (!set.has(l.code)) set.set(l.code, l.couleur);
    }));
    return Array.from(set.entries());
  }, [aggsByYear, years]);

  const W = 360, H = 220, M = { t: 10, r: 10, b: 30, l: 10 };
  const innerW = W - M.l - M.r;
  const innerH = H - M.t - M.b;
  const colW = innerW / years.length;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="240">
      {years.map((y, i) => {
        const ag = aggsByYear[y];
        const total = ag.listes.reduce((s, l) => s + l.voix, 0);
        let acc = 0;
        const x = M.l + i * colW + 8;
        const cw = colW - 16;
        return (
          <g key={y} style={{ cursor: "pointer" }} onClick={() => setYear(y)}>
            {ag.listes.map(l => {
              const h = (l.voix / total) * innerH;
              const yPos = M.t + acc;
              acc += h;
              return (
                <rect key={l.code} x={x} y={yPos} width={cw} height={h}
                      fill={l.couleur} opacity={year === y ? 1 : 0.55}
                      stroke="white" strokeWidth="1" />
              );
            })}
            <text x={x + cw / 2} y={H - 12} textAnchor="middle"
                  fontFamily="var(--font-body)" fontSize="11"
                  fontWeight={year === y ? "800" : "600"}
                  fill={year === y ? "#FF6900" : "#575252"}>
              {y}
            </text>
            {year === y && (
              <rect x={x - 2} y={M.t - 4} width={cw + 4} height={innerH + 8}
                    fill="none" stroke="#FF6900" strokeWidth="1.5" rx="3" />
            )}
          </g>
        );
      })}
    </svg>
  );
}

function FactBlock({ kicker, title, body }) {
  return (
    <div style={{ paddingLeft: 14, borderLeft: "3px solid var(--ap-orange)" }}>
      <div style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--ap-orange)" }}>{kicker}</div>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 17, color: "var(--ap-black)", letterSpacing: "-0.01em", margin: "4px 0 4px" }}>{title}</div>
      <div style={{ fontSize: 13, color: "var(--fg-3)", lineHeight: 1.5 }}>{body}</div>
    </div>
  );
}

Object.assign(window, { PageAccueil });
