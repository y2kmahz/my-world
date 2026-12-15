
/* ==========================================================
   LUMEN – game data and rendering
   ========================================================== */

const GAMES = [
  {
    id: "the-quiet-garden",
    title: "The Quiet Garden",
    category: "Relaxing",
    tagline: "Tend a slow, ambient garden at your own pace. No timers, no pressure.",
    featured: true,
    soon: false,
    url: "https://y2kmahz.github.io/the-quiet-garden/",
    image: "./images/quiet-garden.jpg",
    palette: ["#d6ecc4", "#3f7d65", "#10201c"]
  },
  {
    id: "torturelab",
    title: "TortureLab",
    category: "Horror",
    tagline: "A dark experiment where every choice leaves a mark. Not for the faint-hearted.",
    featured: true,
    soon: false,
    url: "https://y2kmahz.github.io/tormentlab/",
    image: "./images/torturelab.jpg",
    palette: ["#be3c30", "#4a1a1b", "#0b0808"]
  },
  {
    id: "soon-adventure",
    title: "Coming soon",
    category: "Adventure",
    tagline: "A new world to explore is on its way.",
    featured: false,
    soon: true,
    url: "",
    image: "",
    palette: ["#f0b86e", "#2d6a72", "#12171a"]
  },
  {
    id: "soon-puzzle",
    title: "Coming soon",
    category: "Puzzle",
    tagline: "A thoughtful puzzle experience is on its way.",
    featured: false,
    soon: true,
    url: "",
    image: "",
    palette: ["#a796ec", "#3a3a7a", "#0f0e1a"]
  },
  {
    id: "soon-simulation",
    title: "Coming soon",
    category: "Simulation",
    tagline: "A new simulation is on its way.",
    featured: false,
    soon: true,
    url: "",
    image: "",
    palette: ["#82beeb", "#2a4f7a", "#0d131a"]
  },
  {
    id: "soon-relaxing",
    title: "Coming soon",
    category: "Relaxing",
    tagline: "Another calm corner is on its way.",
    featured: false,
    soon: true,
    url: "",
    image: "",
    palette: ["#e6d9b0", "#5a7a52", "#12180f"]
  }
];

/* ---------- helpers ---------- */

const state = { query: "", category: "All" };
const $ = (id) => document.getElementById(id);

function esc(text) {
  const d = document.createElement("div");
  d.textContent = text == null ? "" : String(text);
  return d.innerHTML;
}

function artStyle(game) {
  if (game.image) {
    return "background-image:url('" + encodeURI(game.image) + "');background-size:cover;background-position:center;";
  }

  const [hi, mid, deep] = game.palette;

  return "background:" +
    "radial-gradient(circle at 72% 26%," + hi + "e6 0,transparent 16%)," +
    "radial-gradient(ellipse at 22% 92%," + mid + " 0,transparent 62%)," +
    "radial-gradient(ellipse at 82% 72%," + mid + "99 0,transparent 55%)," +
    "linear-gradient(170deg," + mid + "55," + deep + ")," + deep;
}

/* ---------- rendering ---------- */

function featuredCard(g) {
  return '<a class="fcard" href="' + esc(g.url || "#browse") + '" aria-label="' + esc(g.title) + ', ' + esc(g.category) + '">' +
    '<div class="art" style="' + artStyle(g) + '"></div>' +
    '<div class="shade"></div>' +
    '<div class="body">' +
      '<span class="tag">HOT PICK · ' + esc(g.category) + '</span>' +
      '<h2>' + esc(g.title) + '</h2>' +
      '<p>' + esc(g.tagline) + '</p>' +
      '<span class="play">Let’s play <b aria-hidden="true">↗</b></span>' +
    '</div></a>';
}

function gameCard(g) {
  return '<a class="gcard' + (g.soon ? ' soon' : '') + '" href="' + esc(g.url || "#browse") + '"' +
    (g.soon ? ' aria-disabled="true" tabindex="-1"' : '') + '>' +
    '<div class="thumb">' +
      '<div class="art" style="' + artStyle(g) + '"></div>' +
      '<div class="shade"></div>' +
      '<span class="tag">' + esc(g.category) + '</span>' +
    '</div>' +
    '<div class="info"><h3>' + esc(g.title) + '</h3><p>' + esc(g.tagline) + '</p></div>' +
    '</a>';
}

function renderFeatured() {
  $("featured-grid").innerHTML =
    GAMES.filter((g) => g.featured).map(featuredCard).join("");
}

function renderChips() {
  const cats = ["All"].concat(
    GAMES.map((g) => g.category).filter((c, i, a) => a.indexOf(c) === i)
  );

  $("chips").innerHTML = cats.map((c) =>
    '<button type="button" class="chip" data-cat="' + esc(c) +
    '" aria-pressed="' + (c === state.category) + '">' + esc(c) + '</button>'
  ).join("");
}

function renderGrid() {
  const q = state.query.trim().toLowerCase();

  const list = GAMES.filter((g) => {
    const inCat = state.category === "All" || g.category === state.category;
    const inText = !q ||
      (g.title + " " + g.tagline + " " + g.category).toLowerCase().includes(q);

    return inCat && inText;
  });

  $("grid").innerHTML = list.map(gameCard).join("");
  $("empty").hidden = list.length > 0;
  $("empty-q").textContent = state.query.trim() || state.category;
}

/* ---------- events ---------- */

$("search").addEventListener("input", (e) => {
  state.query = e.target.value;
  renderGrid();
});

$("chips").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;

  state.category = btn.dataset.cat;
  renderChips();
  renderGrid();
});

/* ---------- start ---------- */

renderFeatured();
renderChips();
renderGrid();
