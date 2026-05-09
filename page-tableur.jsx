/* Page Tableur — vue tableau filtrable des 136 lignes du fichier source. */

function PageTableur({ year, push }) {
  const [filters, setFilters] = useState({
    q: "",
    circo: "all",
    epci: "all",
    hasNE: "all",   // all | yes | no
    minPop: 0,
    minGE: 0,
    sort: "population",
    dir: "desc",
  });
  const set = (k, v) => setFilters(f => ({ ...f, [k]: v }));

  const rows = useMemo(() => {
    let r = D.COMMUNES.slice();
    if (filters.q) {
      const q = filters.q.toLowerCase();
      r = r.filter(c => c.name.toLowerCase().includes(q) || c.insee.includes(q));
    }
    if (filters.circo !== "all") r = r.filter(c => String(c.circo) === filters.circo);
    if (filters.epci !== "all")  r = r.filter(c => c.epci === filters.epci);
    if (filters.hasNE === "yes") r = r.filter(c => (c.adherents?.length || 0) > 0);
    if (filters.hasNE === "no")  r = r.filter(c => (c.adherents?.length || 0) === 0);
    if (filters.minPop > 0)      r = r.filter(c => c.population >= filters.minPop);
    if (filters.minGE > 0)       r = r.filter(c => c.elusLocaux >= filters.minGE);
    const dir = filters.dir === "desc" ? -1 : 1;
    r.sort((a, b) => {
      const k = filters.sort;
      if (k === "name") return a.name.localeCompare(b.name, "fr") * dir;
      if (k === "adherents") return ((a.adherents?.length || 0) - (b.adherents?.length || 0)) * dir;
      return ((a[k] || 0) - (b[k] || 0)) * dir;
    });
    return r;
  }, [filters]);

  const totals = useMemo(() => ({
    n: rows.length,
    pop: rows.reduce((s, c) => s + c.population, 0),
    elec: rows.reduce((s, c) => s + c.electeurs, 0),
    ge: rows.reduce((s, c) => s + c.elusLocaux, 0),
    adh: rows.reduce((s, c) => s + (c.adherents?.length || 0), 0),
  }), [rows]);

  const epciList = useMemo(() => Array.from(new Set(D.COMMUNES.map(c => c.epci))).sort(), []);

  const reset = () => setFilters({
    q: "", circo: "all", epci: "all", hasNE: "all",
    minPop: 0, minGE: 0, sort: "population", dir: "desc",
  });

  const sortBy = (k) => {
    if (filters.sort === k) set("dir", filters.dir === "desc" ? "asc" : "desc");
    else { setFilters(f => ({ ...f, sort: k, dir: "desc" })); }
  };
  const arrow = (k) => filters.sort === k ? (filters.dir === "desc" ? " ▾" : " ▴") : "";

  return (
    <div className="container">
      <div className="eyebrow-orange">Données sources</div>
      <h1 className="page-title">Tableur — {D.COMMUNES.length} communes &amp; arrondissements</h1>
      <p className="page-sub">Vue brute du fichier source. Filtrez par circonscription, EPCI, présence d'adhérent NE13, taille de la commune ou nombre de grands électeurs. Cliquez une ligne pour ouvrir la fiche commune.</p>

      <div className="tab-filters">
        <div className="filter-row">
          <label className="f-block">
            <span>Recherche</span>
            <input value={filters.q} onChange={(e) => set("q", e.target.value)} placeholder="Nom ou INSEE…" />
          </label>
          <label className="f-block">
            <span>Circonscription</span>
            <select value={filters.circo} onChange={(e) => set("circo", e.target.value)}>
              <option value="all">Toutes (16)</option>
              {D.CIRCONSCRIPTIONS.map(c => (
                <option key={c.num} value={c.num}>{c.num} · {c.name}</option>
              ))}
            </select>
          </label>
          <label className="f-block">
            <span>EPCI</span>
            <select value={filters.epci} onChange={(e) => set("epci", e.target.value)}>
              <option value="all">Tous</option>
              {epciList.map(e => <option key={e} value={e}>{e}</option>)}
            </select>
          </label>
          <label className="f-block">
            <span>Adhérent NE13</span>
            <div className="seg">
              {[
                { v: "all", l: "Tous" },
                { v: "yes", l: "Avec NE13" },
                { v: "no",  l: "Sans" },
              ].map(o => (
                <button key={o.v}
                  className={filters.hasNE === o.v ? "on" : ""}
                  onClick={() => set("hasNE", o.v)}>{o.l}</button>
              ))}
            </div>
          </label>
        </div>
        <div className="filter-row">
          <label className="f-block">
            <span>Population min · {fmt(filters.minPop)} hab.</span>
            <input type="range" min="0" max="100000" step="500" value={filters.minPop}
                   onChange={(e) => set("minPop", +e.target.value)} />
          </label>
          <label className="f-block">
            <span>Grands électeurs min · {fmt(filters.minGE)}</span>
            <input type="range" min="0" max="80" step="1" value={filters.minGE}
                   onChange={(e) => set("minGE", +e.target.value)} />
          </label>
          <div className="f-block" style={{ flex: "0 0 auto", justifyContent: "flex-end" }}>
            <button className="btn-reset" onClick={reset}>Réinitialiser</button>
          </div>
        </div>

        <div className="filter-summary">
          <span><b>{totals.n}</b> ligne{totals.n > 1 ? "s" : ""}</span>
          <span><b>{fmt(totals.pop)}</b> hab.</span>
          <span><b>{fmt(totals.elec)}</b> électeurs</span>
          <span><b>{fmt(totals.ge)}</b> grands électeurs</span>
          <span><b>{fmt(totals.adh)}</b> adhérents NE13</span>
        </div>
      </div>

      <div className="card elev" style={{ padding: 0, overflow: "hidden" }}>
        <div className="tableur-scroll">
          <table className="tbl tableur">
            <thead>
              <tr>
                <th onClick={() => sortBy("name")} style={{ cursor: "pointer", textAlign: "left" }}>Commune{arrow("name")}</th>
                <th>INSEE</th>
                <th>EPCI</th>
                <th>Circo.</th>
                <th onClick={() => sortBy("population")} style={{ cursor: "pointer", textAlign: "right" }}>Pop. 2022{arrow("population")}</th>
                <th onClick={() => sortBy("electeurs")} style={{ cursor: "pointer", textAlign: "right" }}>Électeurs{arrow("electeurs")}</th>
                <th onClick={() => sortBy("cm")}        style={{ cursor: "pointer", textAlign: "right" }}>CM{arrow("cm")}</th>
                <th onClick={() => sortBy("ca")}        style={{ cursor: "pointer", textAlign: "right" }}>CA{arrow("ca")}</th>
                <th onClick={() => sortBy("elusLocaux")}style={{ cursor: "pointer", textAlign: "right" }}>Gds élec.{arrow("elusLocaux")}</th>
                <th onClick={() => sortBy("adherents")} style={{ cursor: "pointer", textAlign: "right" }}>NE13{arrow("adherents")}</th>
                <th>Maire élu en 2026</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(c => {
                const w = c.scrutins[year].listes[0];
                const circo = D.CIRCONSCRIPTIONS.find(x => x.num === c.circo);
                const adh = c.adherents?.length || 0;
                return (
                  <tr key={c.id} onClick={() => push("commune/" + c.id)}>
                    <td className="nm">{c.name}</td>
                    <td className="muted">{c.insee}</td>
                    <td className="muted">{c.epci}</td>
                    <td>
                      {circo ? (
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                          <span style={{ width: 18, height: 18, borderRadius: "50%", background: circo.color, color: "white", fontWeight: 800, fontSize: 10, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{circo.num}</span>
                          <span style={{ color: "var(--fg-3)" }}>{circo.name.replace(/^Marseille — /, "Mars. ")}</span>
                          {c.circo2 && <span style={{ color: "var(--fg-4)" }}>+{c.circo2}</span>}
                        </span>
                      ) : <span className="muted">—</span>}
                    </td>
                    <td style={{ textAlign: "right" }} className="num">{fmt(c.population)}</td>
                    <td style={{ textAlign: "right" }} className="num">{fmt(c.electeurs)}</td>
                    <td style={{ textAlign: "right" }} className="num">{fmt(c.cm)}</td>
                    <td style={{ textAlign: "right" }} className="num muted">{fmt(c.ca)}</td>
                    <td style={{ textAlign: "right" }} className="num"><b>{fmt(c.elusLocaux)}</b></td>
                    <td style={{ textAlign: "right" }}>
                      {adh > 0 ? (
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 8px", borderRadius: 999, background: "var(--ap-orange)", color: "white", fontWeight: 800, fontSize: 11 }}>{adh}</span>
                      ) : <span className="muted">—</span>}
                    </td>
                    <td>
                      {c.maire
                        ? <span><b style={{ color: "var(--ap-black)" }}>{c.maire}</b> <span style={{ color: "var(--fg-4)", fontSize: 11 }}>· {c.parti || "—"}</span></span>
                        : <span className="muted" style={{ fontStyle: "italic" }}>Maire à préciser</span>}
                    </td>
                  </tr>
                );
              })}
              {rows.length === 0 && (
                <tr><td colSpan="11" style={{ textAlign: "center", padding: 32, color: "var(--fg-4)" }}>Aucune commune ne correspond à ces filtres.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { PageTableur });
