const TIERS = {
  plankton: { id: "plankton", label: "Plankton", points: 10, blurb: "The answer everyone blurts out." },
  clever: { id: "clever", label: "Too Clever", points: 15, blurb: "The famously obscure pick. The school thought of it too." },
  schooler: { id: "schooler", label: "Schooler", points: 30, blurb: "Solid. Swims with the school." },
  rare: { id: "rare", label: "Rare", points: 60, blurb: "Genuinely uncommon." },
  deep: { id: "deep", label: "Deep Cut", points: 85, blurb: "True obscurity." },
  krillion: { id: "krillion", label: "One in a Krillion", points: 100, blurb: "The gem on this list. Trench floor." },
  miss: { id: "miss", label: "Miss", points: 0, blurb: "The clock ran out." }
};

const PROMPTS = [
  {
    text: "Name a breakfast food",
    answers: [
      a("Eggs", "plankton", ["egg", "scrambled eggs", "fried eggs"]),
      a("Bacon", "plankton"),
      a("Cereal", "plankton"),
      a("Toast", "schooler"),
      a("Pancakes", "schooler", ["pancake"]),
      a("Oatmeal", "schooler", ["porridge"]),
      a("Waffles", "schooler", ["waffle"]),
      a("Croissant", "clever"),
      a("Eggs Benedict", "clever", ["benedict"]),
      a("Shakshuka", "rare"),
      a("Congee", "rare", ["jook", "rice porridge"]),
      a("Full English", "deep", ["full english breakfast"]),
      a("Menemen", "deep"),
      a("Champorado", "krillion")
    ]
  },
  {
    text: "Name a moon in our solar system",
    answers: [
      a("The Moon", "plankton", ["moon", "luna"]),
      a("Europa", "clever"),
      a("Titan", "schooler"),
      a("Io", "schooler"),
      a("Ganymede", "schooler"),
      a("Callisto", "rare"),
      a("Triton", "rare"),
      a("Enceladus", "rare"),
      a("Phobos", "deep"),
      a("Charon", "deep"),
      a("Mimas", "deep"),
      a("Iapetus", "krillion")
    ]
  },
  {
    text: "Name a string instrument",
    answers: [
      a("Guitar", "plankton"),
      a("Violin", "clever"),
      a("Ukulele", "schooler", ["uke"]),
      a("Bass", "schooler", ["bass guitar"]),
      a("Cello", "schooler"),
      a("Harp", "rare"),
      a("Banjo", "rare"),
      a("Viola", "rare"),
      a("Sitar", "deep"),
      a("Mandolin", "deep"),
      a("Koto", "deep"),
      a("Nyckelharpa", "krillion")
    ]
  },
  {
    text: "Name a board game",
    answers: [
      a("Chess", "plankton"),
      a("Monopoly", "plankton"),
      a("Catan", "clever", ["settlers of catan"]),
      a("Checkers", "schooler", ["draughts"]),
      a("Scrabble", "schooler"),
      a("Clue", "schooler", ["cluedo"]),
      a("Risk", "rare"),
      a("Ticket to Ride", "rare"),
      a("Go", "deep"),
      a("Azul", "deep"),
      a("Twilight Imperium", "krillion")
    ]
  },
  {
    text: "Name a city with a metro",
    answers: [
      a("New York", "plankton", ["nyc", "new york city"]),
      a("London", "plankton"),
      a("Paris", "clever"),
      a("Tokyo", "schooler"),
      a("Chicago", "schooler"),
      a("Washington", "schooler", ["dc", "washington dc"]),
      a("Moscow", "rare"),
      a("Seoul", "rare"),
      a("Mexico City", "rare"),
      a("Stockholm", "deep"),
      a("Cairo", "deep"),
      a("Osaka", "deep"),
      a("Tbilisi", "krillion")
    ]
  },
  {
    text: "Name a dog breed",
    answers: [
      a("Labrador", "plankton", ["lab", "labrador retriever"]),
      a("Golden Retriever", "plankton", ["golden"]),
      a("Poodle", "schooler"),
      a("German Shepherd", "schooler", ["alsatian"]),
      a("Bulldog", "schooler"),
      a("Beagle", "schooler"),
      a("Husky", "clever", ["siberian husky"]),
      a("Corgi", "clever"),
      a("Dachshund", "schooler", ["wiener dog"]),
      a("Shih Tzu", "rare"),
      a("Afghan Hound", "rare"),
      a("Basenji", "deep"),
      a("Saluki", "deep"),
      a("Xoloitzcuintli", "krillion", ["xolo"])
    ]
  },
  {
    text: "Name a cheese",
    answers: [
      a("Cheddar", "plankton"),
      a("Mozzarella", "schooler"),
      a("Swiss", "schooler"),
      a("Parmesan", "clever", ["parmigiano"]),
      a("Brie", "schooler"),
      a("Gouda", "schooler"),
      a("Blue Cheese", "schooler", ["blue"]),
      a("Feta", "rare"),
      a("Gruyere", "rare"),
      a("Manchego", "rare"),
      a("Halloumi", "deep"),
      a("Roquefort", "deep"),
      a("Epoisses", "krillion")
    ]
  },
  {
    text: "Name a sport played with a ball",
    answers: [
      a("Soccer", "plankton", ["football"]),
      a("Basketball", "schooler"),
      a("Baseball", "schooler"),
      a("Tennis", "schooler"),
      a("Golf", "clever"),
      a("Volleyball", "schooler"),
      a("American Football", "schooler"),
      a("Table Tennis", "schooler", ["ping pong", "pingpong"]),
      a("Cricket", "rare"),
      a("Rugby", "rare"),
      a("Lacrosse", "rare"),
      a("Polo", "deep"),
      a("Water Polo", "deep"),
      a("Sepak Takraw", "krillion")
    ]
  },
  {
    text: "Name a mythical creature",
    answers: [
      a("Dragon", "plankton"),
      a("Unicorn", "clever"),
      a("Phoenix", "schooler"),
      a("Mermaid", "schooler"),
      a("Griffin", "schooler", ["gryphon"]),
      a("Pegasus", "schooler"),
      a("Cyclops", "schooler"),
      a("Kraken", "rare"),
      a("Yeti", "rare"),
      a("Basilisk", "deep"),
      a("Banshee", "deep"),
      a("Chupacabra", "deep"),
      a("Qilin", "krillion", ["kirin"])
    ]
  },
  {
    text: "Name a programming language",
    answers: [
      a("Python", "plankton"),
      a("JavaScript", "schooler", ["js"]),
      a("Java", "clever"),
      a("C", "schooler"),
      a("C++", "schooler", ["cpp", "cplusplus"]),
      a("HTML", "clever"),
      a("Ruby", "schooler"),
      a("PHP", "schooler"),
      a("TypeScript", "schooler", ["ts"]),
      a("SQL", "schooler"),
      a("Rust", "rare"),
      a("Go", "rare", ["golang"]),
      a("Swift", "rare"),
      a("Kotlin", "rare"),
      a("Haskell", "deep"),
      a("COBOL", "deep"),
      a("APL", "krillion")
    ]
  },
  {
    text: "Name a flower",
    answers: [
      a("Rose", "plankton"),
      a("Tulip", "schooler"),
      a("Daisy", "schooler"),
      a("Sunflower", "schooler"),
      a("Orchid", "clever"),
      a("Lily", "schooler"),
      a("Lavender", "schooler"),
      a("Daffodil", "rare"),
      a("Violet", "rare"),
      a("Peony", "rare"),
      a("Chrysanthemum", "deep", ["mum"]),
      a("Bird of Paradise", "deep"),
      a("Rafflesia", "krillion")
    ]
  },
  {
    text: "Name a sea creature that is not a fish",
    answers: [
      a("Whale", "plankton"),
      a("Dolphin", "schooler"),
      a("Octopus", "clever"),
      a("Jellyfish", "schooler"),
      a("Crab", "schooler"),
      a("Lobster", "schooler"),
      a("Starfish", "schooler", ["sea star"]),
      a("Shrimp", "schooler"),
      a("Squid", "rare"),
      a("Oyster", "rare"),
      a("Krill", "rare"),
      a("Manatee", "deep"),
      a("Nautilus", "deep"),
      a("Leaf Sheep", "krillion")
    ]
  },
  {
    text: "Name a chemical element",
    answers: [
      a("Oxygen", "plankton"),
      a("Gold", "clever"),
      a("Iron", "schooler"),
      a("Hydrogen", "schooler"),
      a("Carbon", "schooler"),
      a("Helium", "schooler"),
      a("Silver", "schooler"),
      a("Sodium", "rare"),
      a("Uranium", "rare"),
      a("Neon", "rare"),
      a("Mercury", "deep"),
      a("Tungsten", "deep"),
      a("Einsteinium", "krillion")
    ]
  },
  {
    text: "Name a dessert",
    answers: [
      a("Cake", "plankton"),
      a("Ice Cream", "plankton", ["icecream"]),
      a("Cookie", "schooler", ["cookies"]),
      a("Pie", "schooler"),
      a("Brownie", "schooler"),
      a("Donut", "schooler", ["doughnut"]),
      a("Cheesecake", "clever"),
      a("Pudding", "schooler"),
      a("Tiramisu", "rare"),
      a("Creme Brulee", "rare", ["creme brulee"]),
      a("Baklava", "rare"),
      a("Mochi", "deep"),
      a("Cannoli", "deep"),
      a("Knafeh", "krillion", ["kunafa", "kanafeh"])
    ]
  },
  {
    text: "Name a bird",
    answers: [
      a("Pigeon", "plankton"),
      a("Eagle", "clever"),
      a("Robin", "schooler"),
      a("Sparrow", "schooler"),
      a("Crow", "schooler"),
      a("Parrot", "schooler"),
      a("Penguin", "schooler"),
      a("Owl", "schooler"),
      a("Flamingo", "rare"),
      a("Peacock", "rare"),
      a("Hummingbird", "rare"),
      a("Albatross", "deep"),
      a("Kiwi", "deep"),
      a("Kakapo", "krillion")
    ]
  },
  {
    text: "Name a kitchen tool",
    answers: [
      a("Knife", "plankton"),
      a("Spoon", "schooler"),
      a("Fork", "schooler"),
      a("Spatula", "schooler"),
      a("Whisk", "clever"),
      a("Pan", "schooler", ["frying pan", "skillet"]),
      a("Peeler", "schooler"),
      a("Tongs", "schooler"),
      a("Ladle", "rare"),
      a("Colander", "rare"),
      a("Mortar and Pestle", "deep", ["mortar", "pestle"]),
      a("Mandoline", "deep"),
      a("Mezzaluna", "krillion")
    ]
  },
  {
    text: "Name a way to travel between cities",
    answers: [
      a("Car", "plankton"),
      a("Plane", "clever", ["airplane", "aeroplane"]),
      a("Train", "schooler"),
      a("Bus", "schooler"),
      a("Bike", "schooler", ["bicycle"]),
      a("Boat", "schooler"),
      a("Taxi", "schooler", ["cab"]),
      a("Ferry", "rare"),
      a("Helicopter", "rare"),
      a("Tram", "rare"),
      a("Sleeper Train", "deep"),
      a("Hydrofoil", "deep"),
      a("Maglev", "krillion")
    ]
  },
  {
    text: "Name a gemstone",
    answers: [
      a("Diamond", "plankton"),
      a("Ruby", "schooler"),
      a("Emerald", "schooler"),
      a("Sapphire", "schooler"),
      a("Amethyst", "clever"),
      a("Pearl", "schooler"),
      a("Opal", "rare"),
      a("Topaz", "rare"),
      a("Garnet", "rare"),
      a("Turquoise", "rare"),
      a("Jade", "deep"),
      a("Alexandrite", "deep"),
      a("Painite", "krillion")
    ]
  },
  {
    text: "Name a holiday",
    answers: [
      a("Christmas", "plankton"),
      a("Halloween", "schooler"),
      a("Thanksgiving", "schooler"),
      a("Easter", "schooler"),
      a("New Year", "schooler", ["new years", "new year's", "new years day"]),
      a("Valentine's Day", "schooler", ["valentines", "valentines day"]),
      a("Independence Day", "schooler", ["fourth of july", "4th of july", "july 4th"]),
      a("Cinco de Mayo", "clever"),
      a("Hanukkah", "rare", ["chanukah"]),
      a("Diwali", "rare"),
      a("Eid", "rare", ["eid al fitr"]),
      a("Lunar New Year", "rare", ["chinese new year"]),
      a("Day of the Dead", "deep", ["dia de los muertos"]),
      a("Holi", "deep"),
      a("Nowruz", "krillion")
    ]
  },
  {
    text: "Name a kind of weather",
    answers: [
      a("Rain", "plankton"),
      a("Snow", "schooler"),
      a("Wind", "schooler"),
      a("Thunderstorm", "schooler", ["thunder", "storm"]),
      a("Tornado", "clever"),
      a("Hurricane", "schooler"),
      a("Drizzle", "schooler"),
      a("Fog", "rare"),
      a("Hail", "rare"),
      a("Blizzard", "rare"),
      a("Drought", "rare"),
      a("Sleet", "deep"),
      a("Haboob", "deep"),
      a("Virga", "krillion")
    ]
  },
  {
    text: "Name a cartoon character",
    answers: [
      a("Mickey Mouse", "plankton", ["mickey"]),
      a("SpongeBob", "schooler", ["spongebob squarepants"]),
      a("Homer Simpson", "schooler", ["homer"]),
      a("Bugs Bunny", "schooler", ["bugs"]),
      a("Scooby-Doo", "schooler", ["scooby"]),
      a("Pikachu", "schooler"),
      a("Elsa", "clever"),
      a("Shrek", "schooler"),
      a("Goku", "clever"),
      a("Peter Griffin", "rare", ["peter"]),
      a("Stewie", "deep", ["stewie griffin"]),
      a("Zim", "deep", ["invader zim"]),
      a("Samurai Jack", "krillion")
    ]
  }
];

const EPOCH = Date.UTC(2026, 6, 16);
const DAILY_KEY = "krillion-clone-daily";
const ACTIVE_KEY = "krillion-clone-active";

const app = document.querySelector("#app");
const scene = document.querySelector("#scene");
const menu = document.querySelector("#menu");
const menuBtn = document.querySelector("#menu-btn");

let state = null;
let timerId = 0;
let pending = null;

function a(text, tier, aliases = []) {
  return { text, tier, aliases };
}

function norm(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function editDistance(left, right) {
  if (Math.abs(left.length - right.length) > 2) return 9;
  const row = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let i = 1; i <= left.length; i += 1) {
    let previous = i - 1;
    row[0] = i;
    for (let j = 1; j <= right.length; j += 1) {
      const saved = row[j];
      const cost = left[i - 1] === right[j - 1] ? 0 : 1;
      row[j] = Math.min(previous + cost, row[j] + 1, row[j - 1] + 1);
      previous = saved;
    }
  }
  return row[right.length];
}

function nyDate(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  const year = Number(parts.find((part) => part.type === "year").value);
  const month = Number(parts.find((part) => part.type === "month").value);
  const day = Number(parts.find((part) => part.type === "day").value);
  return { key: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`, utc: Date.UTC(year, month - 1, day) };
}

function diveNumber(date = new Date()) {
  return Math.floor((nyDate(date).utc - EPOCH) / 86400000) + 1;
}

function mulberry32(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) >>> 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function promptsFor(number) {
  const random = mulberry32(number * 997);
  const pool = PROMPTS.map((prompt, index) => ({ prompt, index }));
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 7).map((entry) => entry.prompt);
}

function loadDaily() {
  try {
    return JSON.parse(localStorage.getItem(DAILY_KEY) || "null");
  } catch {
    return null;
  }
}

function saveDaily(record) {
  localStorage.setItem(DAILY_KEY, JSON.stringify(record));
}

function loadActive() {
  try {
    return JSON.parse(sessionStorage.getItem(ACTIVE_KEY) || "null");
  } catch {
    return null;
  }
}

function saveActive() {
  if (!state || state.mode !== "daily") {
    sessionStorage.removeItem(ACTIVE_KEY);
    return;
  }
  sessionStorage.setItem(ACTIVE_KEY, JSON.stringify({
    dateKey: state.dateKey,
    index: state.index,
    score: state.score,
    log: state.log,
    phase: state.phase === "answering" || state.phase === "countdown" ? "countdown" : state.phase
  }));
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function metres(points) {
  return `${(points * 10).toLocaleString("en-US")} m`;
}

function rating(score) {
  if (score >= 450) return TIERS.krillion;
  if (score >= 351) return TIERS.deep;
  if (score >= 251) return TIERS.rare;
  if (score >= 151) return TIERS.schooler;
  return TIERS.plankton;
}

function setDepth(score) {
  const amount = Math.max(0, Math.min(1, score / 700));
  scene.style.setProperty("--depth", amount.toFixed(3));
}

function findMatch(prompt, raw) {
  const query = norm(raw);
  if (!query) return null;
  const pool = prompt.answers.flatMap((answer) => [answer.text, ...answer.aliases].map((name) => ({
    name: norm(name),
    answer
  })));
  const exact = pool.find((entry) => entry.name === query);
  if (exact) return { answer: exact.answer, distance: 0 };
  let best = null;
  let bestDistance = 9;
  pool.forEach((entry) => {
    if (!entry.name) return;
    const distance = editDistance(query, entry.name);
    const limit = entry.name.length <= 4 ? 1 : 2;
    if (distance <= limit && distance < bestDistance) {
      best = entry;
      bestDistance = distance;
    }
  });
  if (!best) return null;
  return { answer: best.answer, distance: bestDistance };
}

function stopTimer() {
  window.clearInterval(timerId);
  timerId = 0;
}

function openMenu(open) {
  menu.hidden = !open;
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
}

function showHome() {
  stopTimer();
  state = null;
  pending = null;
  setDepth(0);
  const today = nyDate();
  const number = diveNumber();
  const saved = loadDaily();
  const finished = saved && saved.dateKey === today.key ? saved : null;
  const active = loadActive();
  const resume = active && active.dateKey === today.key && active.phase !== "summary";
  app.innerHTML = `
    <details class="howto">
      <summary>How to play</summary>
      <ul>
        <li>Seven prompts today, the same set for every player.</li>
        <li>After a short countdown, you have 25 seconds to name one thing.</li>
        <li>Rare answers score big. Obvious ones barely leave the surface.</li>
        <li>The pick that feels clever often has its own low tier.</li>
        <li>Every point sinks you 10 metres. 700 is the trench.</li>
        <li>One scored dive a day on this browser. Practice any time.</li>
      </ul>
    </details>
    ${finished ? `
      <section class="done-card">
        <p class="kicker">Dive #${number} already logged</p>
        <h2 class="tier-${rating(finished.score).id}">${esc(rating(finished.score).label)}</h2>
        <p class="stat">${finished.score} points · ${metres(finished.score)}</p>
      </section>` : ""}
    <div class="actions">
      <button type="button" class="primary" id="start-daily">${resume ? "▼ Continue descent ▼" : finished ? "View today’s dive" : "▼ Begin descent ▼"}</button>
      <button type="button" class="ghost" id="start-practice">Practice dive</button>
    </div>
    <div class="meta"><span>Dive #${number}</span><span>Resets midnight ET</span></div>
  `;
  document.querySelector("#start-daily").addEventListener("click", () => {
    if (finished && !resume) showSummary(finished, true);
    else startDive("daily", resume ? active : null);
  });
  document.querySelector("#start-practice").addEventListener("click", () => startDive("practice"));
}

function startDive(mode, resume) {
  const today = nyDate();
  const number = diveNumber();
  const dailyPrompts = promptsFor(number);
  state = {
    mode,
    dateKey: today.key,
    number,
    prompts: mode === "practice" ? promptsFor(Date.now()) : dailyPrompts,
    index: resume ? resume.index : 0,
    score: resume ? resume.score : 0,
    log: resume ? resume.log : [],
    phase: resume?.phase === "reveal" ? "reveal" : "countdown",
    endsAt: 0
  };
  pending = null;
  setDepth(state.score);
  saveActive();
  if (state.phase === "reveal") paint();
  else beginCountdown();
}

function beginCountdown() {
  state.phase = "countdown";
  state.endsAt = Date.now() + 3000;
  pending = null;
  paint();
  stopTimer();
  timerId = window.setInterval(tick, 100);
}

function beginAnswer() {
  state.phase = "answering";
  state.endsAt = Date.now() + 25000;
  pending = null;
  paint();
  const input = document.querySelector("#answer");
  if (input) input.focus();
}

function tick() {
  if (!state) return;
  const left = Math.max(0, state.endsAt - Date.now());
  if (state.phase === "countdown") {
    const node = document.querySelector("#count");
    const seconds = Math.ceil(left / 1000);
    if (node) node.textContent = seconds > 0 ? String(seconds) : "Dive";
    if (left <= 0) beginAnswer();
    return;
  }
  if (state.phase === "answering") {
    const seconds = Math.ceil(left / 1000);
    const clock = document.querySelector("#clock");
    if (clock) {
      clock.textContent = `${seconds}s`;
      clock.classList.toggle("low", seconds <= 5);
    }
    if (left <= 0) lockAnswer(null);
  }
}

function currentPrompt() {
  return state.prompts[state.index];
}

function paint() {
  const prompt = currentPrompt();
  const round = state.index + 1;
  if (state.phase === "countdown") {
    app.innerHTML = `
      <section class="count-card">
        <p class="kicker">${state.mode === "practice" ? "Practice" : `Dive #${state.number}`} · ${round} / 7</p>
        <h2>${esc(prompt.text)}</h2>
        <p class="count-num" id="count">3</p>
      </section>`;
    return;
  }
  if (state.phase === "answering") {
    app.innerHTML = `
      <section class="play-card">
        <div class="play-layout">
          <div>
            <div class="hud">
              <span>${state.mode === "practice" ? "Practice" : `Dive #${state.number}`} · ${round} / 7</span>
              <span class="clock" id="clock">25s</span>
            </div>
            <h2 class="prompt">${esc(prompt.text)}</h2>
            <form id="guess-form" class="answer-row">
              <label class="sr" for="answer">Your answer</label>
              <input id="answer" name="answer" autocomplete="off" autocapitalize="words" placeholder="Name one thing" />
              <button class="dive-btn" type="submit">Dive</button>
            </form>
            <p class="hint" id="hint"></p>
            <p class="stat">${state.score} pts · ${metres(state.score)}</p>
          </div>
          ${gaugeHtml()}
        </div>
      </section>`;
    document.querySelector("#guess-form").addEventListener("submit", (event) => {
      event.preventDefault();
      submitGuess();
    });
    return;
  }
  if (state.phase === "reveal") {
    const last = state.log[state.log.length - 1];
    const tier = TIERS[last.tier];
    app.innerHTML = `
      <section class="reveal-card">
        <div class="play-layout">
          <div>
            <p class="kicker">${round} / 7</p>
            <h2 class="prompt">${esc(last.answer || "No answer")}</h2>
            <p class="tier-name tier-${tier.id}">${esc(tier.label)}</p>
            <p class="stat">${tier.points ? `+${tier.points} · sank ${metres(tier.points)}` : "Nothing on the sonar."}</p>
            <p class="blurb">${esc(last.note || tier.blurb)}</p>
            <div class="actions">
              <button type="button" class="primary" id="next">${state.index === 6 ? "Surface" : "▼ Descend ▼"}</button>
            </div>
          </div>
          ${gaugeHtml()}
        </div>
      </section>`;
    document.querySelector("#next").addEventListener("click", nextRound);
  }
}

function gaugeHtml() {
  return `
    <div class="gauge" aria-hidden="true">
      <div class="gauge-fill"></div>
      <svg class="krill-mark" viewBox="0 0 24 12">
        <rect x="4" y="4" width="12" height="4" fill="#ff5d73"/>
        <rect x="16" y="3" width="4" height="2" fill="#ff5d73"/>
        <rect x="16" y="7" width="4" height="2" fill="#ff5d73"/>
        <rect x="8" y="5" width="2" height="2" fill="#1b2430"/>
      </svg>
      <span style="top: 8%">200 m</span>
      <span style="top: 28%">1 km</span>
      <span style="top: 54%">Titanic</span>
      <span style="top: 82%">Trench</span>
    </div>`;
}

function submitGuess() {
  if (!state || state.phase !== "answering") return;
  const input = document.querySelector("#answer");
  const raw = input.value;
  const hint = document.querySelector("#hint");
  if (pending && norm(raw) === norm(pending.typed)) {
    lockAnswer(pending.answer, `Counted as ${pending.answer.text}.`);
    return;
  }
  const match = findMatch(currentPrompt(), raw);
  if (!match) {
    pending = null;
    hint.textContent = raw.trim() ? "No echo. Try another before the clock runs out." : "Type an answer first.";
    return;
  }
  if (match.distance >= 2 && norm(raw) !== norm(match.answer.text)) {
    pending = { typed: raw, answer: match.answer };
    hint.textContent = `${raw.trim()} → ${match.answer.text}. Dive again to confirm.`;
    return;
  }
  const note = norm(raw) === norm(match.answer.text) ? "" : `Counted as ${match.answer.text}.`;
  lockAnswer(match.answer, note);
}

function lockAnswer(answer, note = "") {
  if (!state || state.phase === "reveal" || state.phase === "summary") return;
  stopTimer();
  const tier = answer ? TIERS[answer.tier] : TIERS.miss;
  state.log.push({
    prompt: currentPrompt().text,
    answer: answer ? answer.text : "",
    tier: tier.id,
    points: tier.points,
    note
  });
  state.score += tier.points;
  state.phase = "reveal";
  pending = null;
  setDepth(state.score);
  saveActive();
  paint();
}

function nextRound() {
  if (state.index >= 6) {
    finish();
    return;
  }
  state.index += 1;
  saveActive();
  beginCountdown();
}

function finish() {
  stopTimer();
  const record = {
    dateKey: state.dateKey,
    number: state.number,
    mode: state.mode,
    score: state.score,
    log: state.log
  };
  if (state.mode === "daily") {
    saveDaily(record);
    sessionStorage.removeItem(ACTIVE_KEY);
  }
  showSummary(record, false);
}

function shareText(record) {
  const marks = record.log.map((entry) => ({
    plankton: "🟦",
    clever: "🟨",
    schooler: "🟩",
    rare: "🟪",
    deep: "🟧",
    krillion: "🟥",
    miss: "⬛"
  }[entry.tier] || "⬛")).join("");
  const label = record.mode === "practice" ? "Practice" : `Krillion clone #${record.number}`;
  return `${label}\n${marks}\n${record.score} · ${metres(record.score)}`;
}

function showSummary(record, fromHome) {
  state = null;
  setDepth(record.score);
  const tier = rating(record.score);
  const rows = record.log.map((entry) => `
    <li>
      <span>${esc(entry.prompt)}<br />${esc(entry.answer || "—")}</span>
      <span class="tier-${entry.tier}">${esc(TIERS[entry.tier].label)} · ${entry.points}</span>
    </li>`).join("");
  app.innerHTML = `
    <section class="summary-card">
      <p class="kicker">${record.mode === "practice" ? "Practice dive" : `Dive #${record.number}`}</p>
      <h2 class="tier-${tier.id}">${esc(tier.label)}</h2>
      <p class="stat">${record.score} points · ${metres(record.score)}</p>
      <div class="squares">${record.log.map((entry) => `<i class="${entry.tier}"></i>`).join("")}</div>
      <ul class="log">${rows}</ul>
      <div class="actions">
        <button type="button" class="primary" id="copy">Copy result</button>
        <button type="button" class="ghost" id="home">${fromHome ? "Back" : "Surface"}</button>
      </div>
      <p class="hint" id="copy-note"></p>
    </section>`;
  document.querySelector("#copy").addEventListener("click", async () => {
    const note = document.querySelector("#copy-note");
    try {
      await navigator.clipboard.writeText(shareText(record));
      note.textContent = "Copied.";
      note.classList.add("copied");
    } catch {
      note.textContent = shareText(record);
    }
  });
  document.querySelector("#home").addEventListener("click", showHome);
}

menuBtn.addEventListener("click", () => openMenu(menu.hidden));
document.querySelector("#menu-close").addEventListener("click", () => openMenu(false));
menu.addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (!action) return;
  openMenu(false);
  if (action === "daily") {
    const today = nyDate();
    const saved = loadDaily();
    const active = loadActive();
    if (saved && saved.dateKey === today.key && !(active && active.dateKey === today.key && active.phase !== "summary")) {
      showSummary(saved, true);
    } else {
      startDive("daily", active && active.dateKey === today.key ? active : null);
    }
  } else {
    startDive("practice");
  }
});

const style = document.createElement("style");
style.textContent = ".sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}";
document.head.appendChild(style);

showHome();
