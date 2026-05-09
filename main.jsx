/* Root component — assembles all pages and the tweaks panel */

const METRIC_LABELS = { elusLocaux: "Élus locaux", population: "Population", electeurs: "Électeurs" };
const PALETTE_LABELS = { politique: "Politique", neutre: "Orange", daltonien: "Daltonien" };
const LABEL_LABELS = { majeures: "Principales", toutes: "Toutes", aucune: "Aucune" };
const SIZING_LABELS = { population: "Population", metric: "Métrique", uniforme: "Uniforme" };
const CIRCO_LABELS = { labels: "Avec n°", on: "Régions", off: "Masquer" };

function App() {
  const route = useHashRoute();
  const [year, setYear] = useState(2020);
  const [playing, setPlaying] = useState(false);
  useAutoplay(year, setYear, playing, setPlaying);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Reset selected commune when leaving the map page
  useEffect(() => {
    if (route.page !== "carte") setSelected(null);
  }, [route.page]);

  let body;
  if (route.page === "carte") {
    body = <PageCarte year={year} setYear={setYear} playing={playing} setPlaying={setPlaying}
                       tweaks={t} push={route.push} selected={selected} setSelected={setSelected} />;
  } else if (route.page === "commune") {
    body = <PageCommune id={route.arg} year={year} setYear={setYear}
                         playing={playing} setPlaying={setPlaying} push={route.push} />;
  } else if (route.page === "comparer") {
    body = <PageComparer year={year} setYear={setYear} playing={playing} setPlaying={setPlaying}
                          arg={route.arg} push={route.push} />;
  } else if (route.page === "tableur") {
    body = <PageTableur year={year} push={route.push} />;
  } else if (route.page === "apropos") {
    body = <PageApropos />;
  } else {
    body = <PageAccueil year={year} setYear={setYear} playing={playing}
                         setPlaying={setPlaying} push={route.push} />;
  }

  return (
    <div className="app">
      <Marquee />
      <Header
        page={route.page} push={route.push}
        search={search} setSearch={setSearch}
        searchOpen={searchOpen} setSearchOpen={setSearchOpen}
      />
      <main className="main">{body}</main>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Carte" />
        <TweakRadio
          label="Métrique"
          value={t.metric}
          options={["elusLocaux", "population", "electeurs"]}
          format={(v) => METRIC_LABELS[v]}
          onChange={(v) => setTweak("metric", v)}
        />
        <TweakRadio
          label="Palette"
          value={t.palette}
          options={["politique", "neutre", "daltonien"]}
          format={(v) => PALETTE_LABELS[v]}
          onChange={(v) => setTweak("palette", v)}
        />
        <TweakSection label="Affichage" />
        <TweakRadio
          label="Étiquettes"
          value={t.showLabels}
          options={["majeures", "toutes", "aucune"]}
          format={(v) => LABEL_LABELS[v]}
          onChange={(v) => setTweak("showLabels", v)}
        />
        <TweakRadio
          label="Taille points"
          value={t.dotSizing}
          options={["population", "metric", "uniforme"]}
          format={(v) => SIZING_LABELS[v]}
          onChange={(v) => setTweak("dotSizing", v)}
        />
        <TweakRadio
          label="Circonscriptions"
          value={t.showCircos}
          options={["labels", "on", "off"]}
          format={(v) => CIRCO_LABELS[v]}
          onChange={(v) => setTweak("showCircos", v)}
        />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
