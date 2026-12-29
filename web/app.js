// Idioma ES/EN: ?lang=en en la URL o el botón EN/ES (se recuerda en este navegador).
// El español está escrito en el HTML; aquí solo va el inglés y se guarda el original.

const EN = {
  skip: "Skip to content",
  brandLabel: "Jairo Sierra, home",
  navLabel: "Sections",
  tabHome: "Home",
  tabProjects: "Projects",
  tabGames: "Games",
  tabSala: "Waiting room",
  eyebrow: "Systems Engineering · Pontificia Universidad Javeriana · Bogotá - Colombia",
  heroTitle: 'Three lines, one system: <span class="hl-b">full-stack</span>, <span class="hl-d">data &amp; AI</span> and <span class="hl-q">QA</span>.',
  lead: "I'm Jairo Andrés Sierra, a software developer with a background in Systems Engineering. I work in areas that complement each other: full-stack development, test automation (QA), data analysis and artificial intelligence.",
  lead2: "I see software as a complete cycle: I build the product, test it to make sure it works, analyze its data to know what to improve, and create artificial intelligence solutions that automate repetitive processes.",
  lead3: "Before I consider a project finished, I test it end to end, validate it with the people who will use it and document it. Further down are the projects where I apply this approach.",
  available: "Available for a first junior role",
  ctaRoutes: "See the projects",
  mapTitle: "Line map",
  themeToLight: "Switch to light mode",
  themeToDark: "Switch to dark mode",
  mlTitle: "My stack across several lines",
  mlLegend: "Interchange: the same technology serves more than one line",
  mlTeam: "A product",
  mlJunior: "built for your needs",
  mlSub: "Explore the tools I master in each area and how several of them connect the three lines to build a complete product.",
  lineB: "Line B, Backend",
  lineD: "Line D, Data",
  lineQ: "Line Q, QA",
  stB1: "datos.gov.co",
  stB2: "pandas ETL",
  stQ1: "30 .gov.co websites",
  stQ4: "Weekly ranking",
  routesTitle: "Projects",
  routesKicker: "The routes · Full-stack, Data & AI and QA",
  routesLead: "Fourteen projects: each one has its own repository and tests, and opens from here.",
  kickerV: "Line V · In real use",
  sumV: "A CRM for Colombian driving schools that two driving schools already use every day: enrollment, scheduling with no instructor, vehicle or student clashes, payments, fines, instructors, fleet and road safety plan (PESV), PDF documents and a student portal. Several schools and branches in the same database, with role permissions and an audit log of every change. Team of two; the code is private.",
  rfV1: "Schools using it daily", rfV2: "API and database tests", rfV3: "SQL migrations", rfV4: "Roles with permissions",
  demoV: "Visit the site",
  privV: "Private repository",
  altV: "VIASoft-CO home page, the CRM for driving schools",
  kickerVE: "Line D · Sales analytics",
  sumVE: "End-to-end analytics on real, anonymized data from a stone showroom in Cartagena: a 9-page Power BI dashboard, a web viewer and a demand radar that reads public DANE data. It found, for example, that 3 sales reps bring in 93.4% of sales.",
  rfVE1: "Power BI dashboard pages", rfVE2: "Invoice lines analyzed", rfVE2v: "11,192", rfVE3: "Public sources in the radar", rfVE4: "Data quality checks",
  demoVE: "See the demo",
  pbiVE: "Power BI dashboard",
  altVE: "Veta web viewer overview: sales, sales reps and demand radar",
  kickerM: "Line M · Capstone project with Honorable Mention",
  sumM: "Voice-based medical appointments with AI: patients talk to an Android app, the backend transcribes the audio, understands what they want (book, cancel or reschedule) and books the appointment against simulated clinic schedules using the HL7 FHIR R4 standard. It includes SMS and push reminders, and a web portal to manage patients, appointments and audit logs. Capstone project by a team of four at Pontificia Universidad Javeriana.",
  rfM1: "System services", rfM2: "Health standard", rfM3: "Team members", rfM4: "Recognition", rfM4v: "Honorable Mention",
  demoM: "Try the demo",
  repoM: "See the repositories",
  verTodos: "Original order",
  kickerPA: "Line B · Full stack with Angular and .NET",
  sumPA: "A complete CRUD application to manage people, studies, professions and phone numbers: Angular interface, .NET 10 API and SQL Server on Azure. I picked up this Software Architecture lab again as a legacy project: I documented and fixed its bugs, and added accounts with roles, a change history, concurrent edit control and charts. Each ID card carries security lines drawn from its ID number. Every change is tested in Chromium, Firefox and Safari, on desktop and mobile.",
  rfPA1: "Tests", rfPA2: "Interface",
  notePA: "User “lector”, password “Lector-2026”. Free plan: the demo can take a minute or two to open.",
  demoPA: "Try the demo",
  altPA: "personapi-dotnet home page, with 24 registered people, three ID cards and charts of ages and professions",
  kickerQA: "Line Q · Web, mobile, API and database",
  sumQA: "Automated tests over five demo apps: web with Playwright and Selenium (on Chrome and Firefox), scenarios in Spanish with Cucumber and Serenity, Android with Maestro and Appium, API, contract, SQL, security, performance and WCAG 2.1 accessibility. Everything runs on GitHub Actions with an Allure report. Test cases are managed in Jira and, if a Selenium test fails, the pipeline creates or updates the bug. I found and documented 20 bugs.",
  rfQA1: "Web interface", rfQA2: "Mobile (Android)", rfQA3: "Database", rfQA4: "Documented bugs", allureQA: "See the Allure report",
  rfQA5: "API and contract",
  rfQA6: "Accessibility",
  altQA: "Console summary of the QA Automation Portfolio tests",
  kickerCB: "Line H · Second International Hackathon",
  sumCB: "Web store for coffee and cocoa from producer communities, with a cart, payments and batch traceability on the Solana blockchain. Built by a nine-person team at the Second International Hackathon; I was part of the IT management team.",
  rfCB1: "Team members", rfCB2: "Blockchain",
  altCB: "ChocoByte coffee and cocoa products",
  kickerTT: "Line H · First hackathon",
  sumTT: "Android tourism app for the Aguadas region in Caldas, Colombia: visitors search for places, see them on a map with directions and read or write reviews, while owners publish and edit their places. The map switches between day and night using the phone's light sensor. It uses Firebase for accounts, data and images. Built by a team of four at my first hackathon, in 2024.",
  rfTT1: "Platform", rfTT2: "Maps",
  rfTT3: "Directions",
  altTT: "TuristicApp logo over a collage of destinations",
  altM: "Medix cover: your health, simpler with AI",
  gamesKicker: "Lines F, G and 3D · Web games",
  gamesTitle: "Games",
  gamesLead: "Three games built from scratch for the browser: a daily Colombian one for your phone, a mining game with real-time multiplayer and a co-op 3D one. Same rule as the projects above: automated tests, accessibility and free plans.",
  gameLine: "Games line",
  stateLive: "Live",
  stateBeta: "Beta in development",
  playT: "Try the beta",
  kickerF: "Line F · Frontend · Daily game",
  tagF: "The word of the day, Colombian style.",
  sumF: "A daily game inspired by Wordle: new challenges every day, the same for everyone according to Colombia's date, and when you finish you copy a spoiler-free emoji grid to paste into WhatsApp.",
  modesLabel: "Game modes",
  modeF1: "Word",
  modeF2: "Town with map",
  modeF3: "Saying",
  modeF4: "Category",
  modeF5: "Word search",
  modeF6: "Crossword",
  fF1: "Daily modes",
  fF2: "Tries per challenge",
  fF3: "Unit tests",
  fF4: "Servers, accounts or cookies",
  noteF: "Town mode uses DANE's official coordinates (DIVIPOLA) and a hand-made SVG map. Every saying cites the publication it comes from.",
  playF: "Play Atínele",
  kickerG: "Line G · Real-time game",
  tagG: "Dig, sell, upgrade and go deeper.",
  sumG: "A mining game for phone and PC in three parts: Magnate, a tycoon where shafts, an elevator and transport carry ore to the warehouse; Mine Rails, level-based mine-cart racing with an upgrade workshop; and Versus race, the same track for 2 to 4 players online.",
  capMagnate: "Magnate",
  capRails: "Mine Rails",
  fG1: "Game modes",
  fG2: "Rail worlds",
  fG3: "Players in versus",
  fG4: "Unit tests",
  noteG: "Game logic is pure and deterministic (seeds, 60 Hz physics) and separate from rendering, so two versus players generate the same map. All graphics are drawn with code. No authoritative server: it's for playing with friends, not for a competitive ranking.",
  playG: "Play La mina sin fondo",
  kickerT: "Line 3D · Co-op multiplayer",
  tagT: "Off-road as a team: nobody makes it alone.",
  sumT: "A 3D off-road driving game for up to 4 players. Create a room, share a 5-letter code and cross valleys, snowy mountains and swamps together: get out and push, tow with the winch, repair and ride as a passenger. There is also a race mode with three circuits.",
  capMountain: "Mountain",
  capSwamp: "Swamp",
  mapsCaption: "Each map calls for a vehicle",
  mapsH1: "Map",
  mapsH2: "Challenge",
  mapsH3: "Best vehicle",
  map1: "Valley",
  map1r: "Dirt and hills",
  map2: "Mountain",
  map2r: "Icy canyon",
  map3: "Swamp",
  map3r: "Ford and bridge",
  fT1: "Players",
  fT2: "Vehicles · maps",
  fT3: "E2E tests",
  fT4: "FPS on Medium quality",
  noteT: "Still in development, so it may change or break. The host simulates the physics (Rapier in WASM, fixed 60 Hz step) and the server only relays messages; guests don't download the physics engine. In tests, 4 browsers stay in sync within 0.5 m. Art and sound are generated by code. 72 FPS is the cap of the test screen (RTX 3050).",
  lineX: "Transfer B and Q, full-stack",
  stX2: "RLS on every table",
  kickerX: "Transfer station · Full-stack",
  sumX: "A platform where a small business creates a catalog with its own link and receives ready-made orders on WhatsApp: customers don't sign up or pay on the site. Sellers manage photos, sizes, stock, coupons, delivery fees by area and sales, import products from Shopify, WooCommerce or Excel, and connect other tools through an API and signed webhooks. The administrator approves, suspends and features stores.",
  relX: "Security starts in the database: each store can only see and edit its own data (Supabase RLS on every table), and every rule has an automated test that tries to get around it.",
  demoX: "Open MiTiendaW",
  testsLabel: "Automated tests",
  tUnit: "Unit",
  tDb: "Database and permissions",
  tApi: "Real HTTP API",
  tE2e: "End to end",
  tAxe: "axe violations (WCAG 2.2 AA)",
  stack: "Technologies",
  kickerB: "Line B · Backend",
  titleB: "Medical appointment wait-time API",
  sumB: "Some public hospitals publish on datos.gov.co how many days patients wait for an appointment, each with different columns, periods and formats. A pandas ETL downloads, cleans and unifies them (plus the Clicsalud 2016–2021 archive) and a REST API serves them.",
  noteB: "Free plan: the first request can take up to a minute while the API wakes up.",
  demoB: "Open the API",
  docsB: "Documentation",
  repo: "Code on GitHub",
  kickerD: "Line D · Data",
  titleD: "The waiting room",
  sumD: "A dashboard that consumes the API and shows how many days patients wait for a medical appointment, according to what each hospital publishes: a queue display, clocks, one chair per day of waiting and explorable charts. A second room compares what three health insurers (EPS) report each month. All without drawing conclusions the data can't support.",
  demoD: "Enter the waiting room",
  kickerQ: "Line Q · QA",
  sumQ: "A weekly automated audit of 61 Colombian government websites (ministries, agencies, governor's and mayor's offices): accessibility (WCAG 2.1 AA), mobile, performance and best practices, published as a ranking. On December 21, 2026, 42 of the 46 that could be measured broke at least one rule. Normal visitor traffic only: a few pages per site, with pauses and respecting robots.txt.",
  demoQ: "See the radar",
  footerNav: "Legal and contact links",
  terms: "Terms of use",
  privacy: "Privacy",
  rights: "All rights reserved.",
  carLabelP: "projects",
  kickerTM: "Line AI · Gmail with rules and AI",
  sumTM: "Sorts Gmail with rules and AI: it labels, archives what you don't need to see and leaves anything doubtful in the inbox. It detects sensitive emails inside Google and hides personal data in the rest before asking the AI. Each account has its own categories and gets suggestions for rules and unsubscribing. It never deletes and everything can be undone. It started with a job search, so it also keeps track of applications.",
  rfTM1: "Important emails archived by mistake", rfTM2: "Correct category when rules decide", rfTM3: "Solved without AI", rfTM4: "Automated tests",
  noteTM: "Measured on made-up emails, not real ones. It is not infallible: in the privacy test, 2 of 30 health or security emails reached the AI. The demo can take a minute to open.",
  demoTM: "Try the demo",
  altTM: "Tamiz Mail AI dashboard: which layer decided each email, with made-up data",
  kickerIA: "Line AI · LLM agent",
  sumIA: "A WhatsApp bot to log expenses and income by texting it like a friend: \u201cpagué 45 lucas de taxi\u201d. It understands Colombian amounts, voice notes and receipt photos, tracks per-category budgets, answers finance questions citing its source and builds a web dashboard with charts.",
  rfI1: "Category accuracy (rules + LLM)",
  rfI2: "RAG search accuracy (hit@1)",
  rfI3: "MCP tools",
  rfI4: "pytest tests",
  demoIA: "Try the demo",
  kickerW3: "Line W3 · Team blockchain project",
  sumW3: "Donations for foundations with traceability on the Stellar blockchain: funds are held in escrow by a smart contract and released by milestones once the evidence is validated. Team project; I built the web app and its Supabase integration for photos, evidence and contract events.",
  rfW1: "Contracts on testnet",
  rfW2: "Contract tests",
  rfW3: "Page load (was 7–17 s)",
  rfW4: "Languages · currencies",
  demoW3: "Try the demo",
  altW3: "Bitajón logo: Trust & Hope",
  altIA: "Screenshot of the Lucas AI web demo: project overview and WhatsApp-style chat",
  rfQ1: "Websites audited",
  rfQ2: "Weeks measured",
  rfQ3: "Max. pages per site",
  rfQ4: "pytest tests",
  rfB1: "Sources unified",
  rfB2: "Providers in the archive",
  rfB3: "Endpoints",
  rfB4: "pytest tests",
  rfD1: "Live findings",
  rfD2: "EPS compared",
  rfD3: "Data since",
  rfD4: "Tests (Vitest + pytest)",
  tAxe0: "0 axe violations (WCAG 2.2 AA)",
  altQ: "Screenshot of Radar .gov.co: flat radar view of the websites, average score and weekly charts",
  altD: "Screenshot of The waiting room: queue display with the average waiting days",
  altX: "MiTiendaW home page: \"Create your catalog and get orders on WhatsApp\" above an illustrated neighborhood street",
  carLabelG: "games",
  carPrevP: "Previous project",
  carNextP: "Next project",
  carPrevG: "Previous game",
  carNextG: "Next game",
  visitsLoading: "Counting visits…",
  visitsError: "Couldn't load the counter.",
  footerSrc: "Each project's code has its own license in its repository.",
};

const STORE_KEY = "ja-lang";
const original = new Map();

function readLang() {
  const param = new URLSearchParams(location.search).get("lang");
  if (param === "en" || param === "es") return param;
  try { return localStorage.getItem(STORE_KEY) === "en" ? "en" : "es"; } catch { return "es"; }
}

function remember(el, key, value) {
  if (!original.has(el)) original.set(el, {});
  const saved = original.get(el);
  if (!(key in saved)) saved[key] = value;
  return saved[key];
}

function apply(lang) {
  const en = lang === "en";
  document.documentElement.lang = lang;
  document.title = en ? "Jairo Sierra · Full-stack, Data & AI and QA" : "Jairo Sierra · Full-stack, Datos e IA y QA";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const es = remember(el, "text", el.textContent);
    el.textContent = en ? EN[el.dataset.i18n] ?? es : es;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const es = remember(el, "html", el.innerHTML);
    el.innerHTML = en ? EN[el.dataset.i18nHtml] ?? es : es;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const es = remember(el, "alt", el.getAttribute("alt"));
    el.setAttribute("alt", en ? EN[el.dataset.i18nAlt] ?? es : es);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const es = remember(el, "aria", el.getAttribute("aria-label"));
    el.setAttribute("aria-label", en ? EN[el.dataset.i18nAria] ?? es : es);
  });
  // Mapa de líneas y hero: frases sin data-i18n (diccionario en oficina-tren.js).
  const FR = window.FRASES_EN || {};
  const trTxt = (k) => FR[k] || (/^También en /.test(k) ? "Also in " + k.slice(11).replace(/Datos e IA/g, "Data & AI") : (/ · /.test(k) && k.includes("Datos e IA") ? k.replace(/Datos e IA/g, "Data & AI") : null));
  document.querySelectorAll(".mapa-lineas, .hero-tren").forEach((root) => {
    [root, ...root.querySelectorAll("[aria-label]")].forEach((el) => {
      if (!el.hasAttribute("aria-label") || el.dataset.i18nAria) return;
      const es = remember(el, "aria", el.getAttribute("aria-label"));
      el.setAttribute("aria-label", en ? FR[es] ?? es : es);
    });
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      if (n.parentElement.closest("[data-i18n],[data-i18n-html]")) continue;
      const es = remember(n, "text", n.nodeValue);
      const k = es.trim(), t = en && k ? trTxt(k) : null;
      n.nodeValue = t ? es.replace(k, t) : es;
    }
  });

  // Los proyectos también aceptan ?lang=en: el enlace conserva el idioma elegido.
  document.querySelectorAll("[data-lang-link]").forEach((el) => {
    const url = new URL(el.getAttribute("href"), location.href);
    if (en) url.searchParams.set("lang", "en"); else url.searchParams.delete("lang");
    el.setAttribute("href", url.origin === location.origin ? url.pathname + url.search : url.href);
  });

  const toggle = document.getElementById("lang-toggle");
  toggle.textContent = en ? "ES" : "EN";
  toggle.lang = en ? "es" : "en";
  toggle.setAttribute("aria-label", en ? "Leer en español" : "Read in English");
}

let lang = readLang();
apply(lang);

document.getElementById("lang-toggle").addEventListener("click", () => {
  lang = lang === "en" ? "es" : "en";
  try { localStorage.setItem(STORE_KEY, lang); } catch { /* sin almacenamiento: solo esta visita */ }
  const url = new URL(location.href);
  if (lang === "en") url.searchParams.set("lang", "en"); else url.searchParams.delete("lang");
  history.replaceState(null, "", url);
  apply(lang);
});

// Tren del mapa de líneas: va de estación en estación, se detiene en cada una y la marca
// mientras está parado. Con "reducir movimiento" no se crea.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const horizontal = matchMedia("(min-width: 48rem)");
const TRAVEL = 1800; // ms entre estaciones (igual que la transición de .train)
const STOP = 1600;   // ms parado en cada estación

function stationPoint(li) {
  // Centro del círculo de la estación, relativo a la lista (ver .line li::before en styles.css)
  return horizontal.matches ? [li.offsetLeft + 8, 12] : [12, li.offsetTop + 10];
}

function runLine(line, delay) {
  const stops = [...line.querySelectorAll("li")];
  const train = document.createElement("span");
  train.className = "train";
  train.setAttribute("aria-hidden", "true");
  line.append(train);

  let i = 0;
  let dir = 1;
  const place = (instant) => {
    const [x, y] = stationPoint(stops[i]);
    if (instant) train.style.transition = "none";
    train.style.transform = `translate(${x}px, ${y}px)`;
    if (instant) { train.offsetWidth; train.style.transition = ""; }
  };
  place(true);

  const step = () => {
    stops[i].classList.add("is-stop");
    setTimeout(() => {
      stops[i].classList.remove("is-stop");
      if (i + dir < 0 || i + dir >= stops.length) dir = -dir;
      i += dir;
      place(false);
      setTimeout(step, TRAVEL);
    }, STOP);
  };
  setTimeout(step, delay);
  horizontal.addEventListener("change", () => place(true));
  addEventListener("resize", () => place(true));
}

if (!reduceMotion.matches) {
  document.querySelectorAll(".map .line").forEach((line, n) => runLine(line, n * 900));
}

// Cabecera: marca la sección que se está viendo (Inicio, Proyectos o Juegos).
const navLinks = [...document.querySelectorAll(".tabs a[data-nav]")];
const sections = [
  ["juegos", document.getElementById("juegos")],
  ["rutas", document.getElementById("rutas")],
];
function markNav() {
  const y = innerHeight * 0.35;
  const current = sections.find(([, el]) => el && el.getBoundingClientRect().top <= y)?.[0] ?? "inicio";
  navLinks.forEach((a) => {
    if (a.dataset.nav === current) a.setAttribute("aria-current", current === "inicio" ? "page" : "location");
    else a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", markNav, { passive: true });
addEventListener("hashchange", markNav);
markNav();

// Pantallas de los juegos: se inclinan siguiendo el puntero (solo ratón, y nunca con "reducir movimiento").
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
document.querySelectorAll(".game").forEach((card) => {
  const tilt = card.querySelector(".tilt");
  if (!tilt) return;
  card.addEventListener("pointermove", (e) => {
    if (reduceMotion.matches || !finePointer.matches || e.pointerType !== "mouse") return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.classList.add("is-tracking");
    tilt.style.setProperty("--ry", `${(x * 16).toFixed(2)}deg`);
    tilt.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
  });
  card.addEventListener("pointerleave", () => {
    card.classList.remove("is-tracking");
    tilt.style.removeProperty("--ry");
    tilt.style.removeProperty("--rx");
  });
});

const anio = document.getElementById("anio");
if (anio) anio.textContent = String(new Date().getFullYear());

// Barra de progreso de lectura: si el navegador no soporta animation-timeline, se calcula con JS.
if (!CSS.supports("animation-timeline: scroll()")) {
  const bar = document.querySelector(".read-progress");
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
}

// Contador de visitas (oculto): al tocar "© año Jairo Andrés Sierra" se muestra.
// Se guarda en Supabase con una función que solo suma 1; la tabla no se puede leer ni escribir directo.
// Filtros para no inflar el conteo:
//  - Una visita por navegador y por día (fecha de Bogotá), guardada en localStorage:
//    recargar con F5, abrir otra pestaña o volver el mismo día no suma.
//  - Una persona por navegador (primera vez que entra).
//  - Tus visitas: abre una vez el sitio con ?yo=1 en cada navegador tuyo y ese navegador
//    deja de contar para siempre (?yo=0 lo vuelve a activar).
const SB_URL = "https://vfvsdztgkndeundarbzw.supabase.co/rest/v1/rpc/";
const SB_KEY = "sb_publishable_wydKFMrxdrh1H7Bf__Zu5A_mummutTw"; // clave pública: solo permite llamar las dos funciones del contador
const rpc = (fn, body = {}) =>
  fetch(SB_URL + fn, {
    method: "POST",
    headers: { apikey: SB_KEY, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((rows) => rows[0]);

const leer = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const poner = (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } };
const quitar = (k) => { try { localStorage.removeItem(k); } catch { /* sin almacenamiento */ } };

const yo = new URLSearchParams(location.search).get("yo");
if (yo === "1") poner("ja-dueno", "1");
if (yo === "0") quitar("ja-dueno");

const hoy = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" }).format(new Date()); // AAAA-MM-DD
const esDueno = leer("ja-dueno") === "1";
const esBot = navigator.webdriver || /bot|crawl|spider|preview|lighthouse/i.test(navigator.userAgent);
let conteo = null;
// Solo cuenta si se puede guardar la marca del día: sin almacenamiento cada recarga contaría.
if (!esDueno && !esBot && leer("ja-visita-dia") !== hoy && poner("ja-visita-dia", hoy)) {
  const nueva = leer("ja-persona") !== "1";
  poner("ja-persona", "1");
  conteo = rpc("portafolio_registrar_visita", { nueva_persona: nueva }).catch(() => null);
}

const botonContador = document.getElementById("contador");
const salida = document.getElementById("visitas");
botonContador.addEventListener("click", async () => {
  const abrir = salida.hidden;
  salida.hidden = !abrir;
  botonContador.setAttribute("aria-expanded", String(abrir));
  if (!abrir) return;
  const en = document.documentElement.lang === "en";
  salida.textContent = en ? EN.visitsLoading : "Contando visitas…";
  const c = (await conteo) ?? (await rpc("portafolio_contar_visitas").catch(() => null));
  conteo = null;
  if (!c) { salida.textContent = en ? EN.visitsError : "No se pudo cargar el contador."; return; }
  const n = (x) => Number(x).toLocaleString(en ? "en-US" : "es-CO");
  salida.textContent = en
    ? `${n(c.visitas)} visits · ${n(c.personas)} people`
    : `${n(c.visitas)} visitas · ${n(c.personas)} personas`;
});

// Carruseles (Proyectos siempre; Juegos solo en móvil). El indicador marca la última
// tarjeta al llegar al final, porque en escritorio el scroll no cae en un múltiplo exacto.
document.querySelectorAll("[data-carousel]").forEach((root) => {
  const track = root.querySelector("[data-track]");
  const all = [...track.children];
  let cards = all;
  const dotsBox = root.querySelector("[data-dots]");
  let dots = root.querySelectorAll("[data-dot]");
  const pos = root.querySelector("[data-pos]");
  const prev = root.querySelector("[data-prev]");
  const next = root.querySelector("[data-next]");
  const step = () => cards[0].offsetWidth + (parseFloat(getComputedStyle(track).columnGap) || 0);
  const buildDots = () => {
    if (!dotsBox) return;
    dotsBox.replaceChildren(...cards.map(() => { const d = document.createElement("span"); d.setAttribute("data-dot", ""); return d; }));
    dots = dotsBox.querySelectorAll("[data-dot]");
  };
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    const alFinal = track.scrollLeft >= max - 4;
    const i = alFinal ? cards.length - 1 : Math.min(cards.length - 1, Math.round(track.scrollLeft / step()));
    dots.forEach((d, k) => d.classList.toggle("is-active", k === i));
    pos.textContent = `${i + 1} / ${cards.length}`;
    const tb = track.getBoundingClientRect(), pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    all.forEach((c) => { const b = c.getBoundingClientRect(); c.classList.toggle("is-side", b.left < tb.left + pad - 8 || b.right > tb.right - pad + 8); });
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = max <= 4 || alFinal;
  };
  const mover = (dir) => track.scrollBy({ left: dir * step(), behavior: reduceMotion.matches ? "auto" : "smooth" });
  prev.addEventListener("click", () => mover(-1));
  next.addEventListener("click", () => mover(1));
  track.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  const pad = () => { track.style.scrollPaddingInline = getComputedStyle(track).paddingLeft; };
  pad(); addEventListener("resize", pad);
  root.filtrar = (linea) => {
    const es = (c) => !!linea && (c.dataset.lineas || "").split(" ").includes(linea);
    cards = linea ? [...all.filter(es), ...all.filter((c) => !es(c))] : all;
    cards.forEach((c) => { track.appendChild(c); c.classList.toggle("is-linea", es(c)); });
    track.scrollLeft = 0;
    buildDots();
    update();
  };
  buildDots();
  update();
});

// «Ver los proyectos de esta línea» (mapa y hero): filtra el carrusel de Proyectos
(() => {
  const car = document.querySelector("#rutas [data-carousel]");
  const bar = document.querySelector("[data-filtro]");
  if (!car || !bar || !car.filtrar) return;
  const txt = bar.querySelector("[data-filtro-txt]");
  const NOMBRES = { F: ["Full-stack", "Full-stack"], D: ["Datos e IA", "Data & AI"], Q: ["QA", "QA"] };
  let actual = null;
  const pintar = () => {
    bar.hidden = !actual;
    if (!actual) return;
    const en = document.documentElement.lang === "en";
    txt.textContent = (en ? "First, the projects on the line: " : "Primero los proyectos de la línea: ") + NOMBRES[actual][en ? 1 : 0];
  };
  const filtrar = (l) => { actual = l; car.filtrar(l); pintar(); };
  document.addEventListener("click", (e) => {
    const a = e.composedPath().find((n) => n.getAttribute && n.hasAttribute("data-ver-linea"));
    if (a) filtrar(a.getAttribute("data-ver-linea"));
  });
  bar.querySelector("[data-filtro-todos]").addEventListener("click", () => filtrar(null));
  new MutationObserver(pintar).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();

// Mapa de líneas «Una tecnología, varias líneas»: filtros, escala del tablero y pausa fuera de pantalla
(() => {
  const sec = document.querySelector(".mapa-lineas");
  if (!sec) return;
  const frame = sec.querySelector(".ml-frame");
  const fit = () => { if (frame && frame.clientWidth) frame.style.setProperty("--k", String(frame.clientWidth / 1440)); };
  fit();
  if (window.ResizeObserver && frame) new ResizeObserver(fit).observe(frame);
  const pick = (attr, sel, btns, val) => { sec.setAttribute(attr, val); btns.forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute(sel) === val))); };
  const web = sec.querySelectorAll("[data-pick]"), mov = sec.querySelectorAll("[data-pickm]");
  web.forEach((b) => b.addEventListener("click", () => pick("data-sel", "data-pick", web, b.getAttribute("data-pick"))));
  mov.forEach((b) => b.addEventListener("click", () => pick("data-selm", "data-pickm", mov, b.getAttribute("data-pickm"))));
  // Recorrido automático por las líneas; se detiene en cuanto la persona elige una
  let visible = false, auto = !window.matchMedia("(prefers-reduced-motion: reduce)").matches, n = 0;
  const ORDEN = ["all", "F", "D", "Q", "O"], ORDENM = ["F", "D", "Q", "O"];
  const stop = () => { auto = false; sec.classList.remove("is-auto"); };
  [...web, ...mov].forEach((b) => b.addEventListener("click", (e) => { if (e.isTrusted) stop(); }));
  if (auto) sec.classList.add("is-auto");
  setInterval(() => {
    if (!auto || !visible || document.hidden) return;
    n++;
    pick("data-sel", "data-pick", web, ORDEN[n % ORDEN.length]);
    pick("data-selm", "data-pickm", mov, ORDENM[n % ORDENM.length]);
  }, 5000);
  if (window.IntersectionObserver) new IntersectionObserver((es) => { visible = es[0].isIntersecting; sec.classList.toggle("is-paused", !visible); }).observe(sec);
})();

// Botón de modo claro / oscuro (se recuerda en este navegador)
(() => {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const root = document.documentElement;
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const current = () => root.getAttribute("data-theme") || (mq.matches ? "dark" : "light");
  const label = () => {
    const en = root.lang === "en";
    const toLight = current() === "dark";
    btn.setAttribute("aria-label", toLight ? (en ? "Switch to light mode" : "Cambiar a modo claro") : (en ? "Switch to dark mode" : "Cambiar a modo oscuro"));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", toLight ? "#1A1D21" : "#FAFAF7");
  };
  btn.addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("tema", next); } catch (e) {}
    label();
  });
  mq.addEventListener && mq.addEventListener("change", label);
  new MutationObserver(label).observe(root, { attributes: true, attributeFilter: ["lang"] });
  label();
})();
