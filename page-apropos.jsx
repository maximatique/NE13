/* Page À propos — méthodologie, sources, glossaire */

function PageApropos() {
  return (
    <div className="container">
      <div className="eyebrow-orange">Méthodologie</div>
      <h1 className="page-title">À propos de cet outil.</h1>
      <p className="page-sub">Tableau de bord interne destiné aux élus et collaborateurs politiques pour suivre la composition du collège électoral sénatorial des Bouches-du-Rhône, commune par commune.</p>

      <div style={{ background: "#FFF4E5", border: "1px solid #FF6900", borderLeft: "4px solid #FF6900", borderRadius: 8, padding: "14px 18px", marginBottom: 22, fontSize: 14, color: "#1A1A19", lineHeight: 1.55 }}>
        <b style={{ fontFamily: "var(--font-display)", textTransform: "uppercase", letterSpacing: "0.06em", fontSize: 12, color: "#D55400", display: "block", marginBottom: 4 }}>⚠ Prototype · données possiblement erronées</b>
        Cet outil est une <b>maquette de travail</b>. Les chiffres affichés ne sont pas tous validés et peuvent contenir des erreurs ou des estimations. Ne pas utiliser pour communication externe sans recoupement.
      </div>

      <div className="about-grid">
        <div className="about-card">
          <h3>Ce que fait l'outil</h3>
          <ul>
            <li>Cartographie des <b>119 communes</b> du département.</li>
            <li>Pour chaque commune : population, électeurs inscrits, élus locaux désignés au scrutin sénatorial.</li>
            <li>Résultats détaillés par liste pour les sénatoriales <b>2008, 2014, 2020</b> et projection <b>2026</b>.</li>
            <li>Animation chronologique des scrutins.</li>
            <li>Comparaison côte à côte de deux communes.</li>
            <li>Recherche, filtrage et fiches détaillées exportables.</li>
          </ul>
        </div>
        <div className="about-card">
          <h3>Sources de données</h3>
          <p><span className="tag">Démonstration</span> Cette version utilise des <b>données fictives mais plausibles</b>, calibrées sur les ordres de grandeur réels du département (population INSEE 2024, formules légales du collège sénatorial).</p>
          <p>Pour le passage en production, branchements prévus :</p>
          <ul>
            <li>data.gouv.fr · résultats électoraux officiels</li>
            <li>INSEE · recensement, listes électorales</li>
            <li>Préfecture des Bouches-du-Rhône · listes des grands électeurs</li>
            <li>Ministère de l'Intérieur · résultats sénatoriaux par circonscription</li>
          </ul>
        </div>

        <div className="about-card">
          <h3>Le scrutin sénatorial en bref</h3>
          <p>Les sénateurs sont élus au <b>suffrage universel indirect</b> par un collège de <b>grands électeurs</b> composé exclusivement d'élus :</p>
          <ul>
            <li>Députés et sénateurs en exercice</li>
            <li>Conseillers régionaux et départementaux</li>
            <li><b>Conseillers municipaux</b> (largement majoritaires, ~95 % du collège)</li>
            <li>Délégués supplémentaires des grandes villes</li>
          </ul>
          <p>Dans les Bouches-du-Rhône, <b>8 sénateurs</b> sont élus au scrutin de liste à la <b>représentation proportionnelle</b> à la plus forte moyenne. Le département est en <b>série 2</b> — prochain renouvellement en septembre 2026.</p>
        </div>

        <div className="about-card">
          <h3>Comment se calcule le nombre de grands électeurs ?</h3>
          <p>Le nombre de délégués d'une commune dépend de sa population :</p>
          <table className="tbl">
            <thead>
              <tr>
                <th>Population</th>
                <th>Conseil municipal</th>
                <th>Délégués au scrutin</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>&lt; 100 hab.</td><td className="num">7</td><td>Tous</td></tr>
              <tr><td>100 – 499</td><td className="num">11</td><td>Tous</td></tr>
              <tr><td>500 – 1 499</td><td className="num">15</td><td>Tous</td></tr>
              <tr><td>1 500 – 2 499</td><td className="num">19</td><td>Tous</td></tr>
              <tr><td>2 500 – 3 499</td><td className="num">23</td><td>Tous</td></tr>
              <tr><td>3 500 – 4 999</td><td className="num">27</td><td>Tous</td></tr>
              <tr><td>5 000 – 8 999</td><td className="num">29</td><td>Tous</td></tr>
              <tr><td>≥ 9 000</td><td className="num">33+</td><td>+ 1 délégué / 800 hab.</td></tr>
            </tbody>
          </table>
          <p style={{ fontSize: 13, color: "var(--fg-4)", marginTop: 10 }}>Pour Marseille : 101 conseillers + ~700 délégués supplémentaires.</p>
        </div>

        <div className="about-card">
          <h3>Glossaire</h3>
          <ul>
            <li><b>Grand électeur</b> · membre du collège qui vote aux sénatoriales.</li>
            <li><b>Liste</b> · groupe de candidats présenté à la proportionnelle.</li>
            <li><b>Tête de liste</b> · liste arrivée en première position.</li>
            <li><b>Série 2</b> · une moitié des sénateurs (renouvellement 2014/2020/2026).</li>
            <li><b>EPCI</b> · établissement public de coopération intercommunale.</li>
          </ul>
        </div>

        <div className="about-card" style={{ background: "var(--ap-black)", color: "white", borderColor: "var(--ap-black)" }}>
          <h3 style={{ color: "white" }}>Contact</h3>
          <p style={{ color: "rgba(255,255,255,.85)" }}>
            <b style={{ color: "white" }}>Nouvelle Énergie 13</b><br />
            <a href="mailto:nouvelleenergiepaysdaix@gmail.com" style={{ color: "var(--ap-orange)", fontWeight: 700, textDecoration: "none" }}>nouvelleenergiepaysdaix@gmail.com</a>
          </p>
          <div style={{ marginTop: 14, display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span className="tag">v0.4.0</span>
            <span className="tag cyan">Maj. mai 2026</span>
            <span className="tag dark">Usage interne</span>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { PageApropos });
