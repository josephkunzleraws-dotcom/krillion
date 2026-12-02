import { useEffect, useRef, useState } from "react";

const SECONDS = 30;
const RUN_KEY = "overlap-run";

async function api(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(body.error || "Something went wrong");
    error.status = response.status;
    throw error;
  }
  return body;
}

function shareCode() {
  const match = window.location.pathname.match(/^\/s\/([a-z0-9]+)$/);
  return match ? match[1] : "";
}

export default function App() {
  const [phase, setPhase] = useState("loading");
  const [run, setRun] = useState(null);
  const [day, setDay] = useState("");
  const [board, setBoard] = useState([]);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const shared = shareCode();

  async function loadBoard() {
    const today = await api("/api/today");
    setDay(today.day);
    setBoard(today.board);
    return today;
  }

  useEffect(() => {
    let cancel = false;
    (async () => {
      try {
        if (shared) {
          const found = await api(`/api/runs/${shared}`);
          if (cancel) return;
          setRun(found);
          setPhase("results");
          return;
        }
        await loadBoard();
        const saved = sessionStorage.getItem(RUN_KEY);
        if (!saved) {
          if (!cancel) setPhase("home");
          return;
        }
        const existing = await api(`/api/runs/${saved}`);
        if (cancel) return;
        setRun(existing);
        setPhase(existing.done ? "results" : "answer");
      } catch {
        sessionStorage.removeItem(RUN_KEY);
        if (!cancel) setPhase(shared ? "missing" : "home");
      }
    })();
    return () => {
      cancel = true;
    };
  }, [shared]);

  async function start(event) {
    event.preventDefault();
    setError("");
    const name = String(new FormData(event.currentTarget).get("name") || "").trim();
    try {
      const created = await api("/api/runs", {
        method: "POST",
        body: JSON.stringify({ name })
      });
      sessionStorage.setItem(RUN_KEY, created.code);
      setRun(created);
      setPhase("answer");
    } catch (err) {
      setError(err.message);
    }
  }

  async function submit(raw) {
    try {
      const next = await api(`/api/runs/${run.code}/answers`, {
        method: "POST",
        body: JSON.stringify({ answer: raw })
      });
      setRun(next);
      setPhase("reveal");
    } catch (err) {
      if (err.status === 409) {
        const next = await api(`/api/runs/${run.code}`);
        setRun(next);
        setPhase(next.done ? "results" : "reveal");
        return;
      }
      throw err;
    }
  }

  function continueRun() {
    if (run.done) {
      loadBoard().catch(() => {});
      setPhase("results");
      return;
    }
    setPhase("answer");
  }

  function playAgain() {
    sessionStorage.removeItem(RUN_KEY);
    setRun(null);
    setCopied(false);
    if (shared) {
      window.location.assign("/");
      return;
    }
    loadBoard().then(() => setPhase("home")).catch((err) => setError(err.message));
  }

  async function copyScore() {
    try {
      await navigator.clipboard.writeText(scoreText(run));
      setCopied(true);
    } catch {
      setCopied(false);
      setError(scoreText(run));
    }
  }

  if (phase === "loading") {
    return <main className="shell"><p className="lede">Loading today's overlap…</p></main>;
  }
  if (phase === "missing") {
    return (
      <main className="shell setup">
        <p className="mark">Overlap</p>
        <h1>That score isn't here.</h1>
        <a className="primary link" href="/">Play today</a>
      </main>
    );
  }
  if (phase === "home") {
    return (
      <main className="shell setup">
        <p className="mark">Overlap</p>
        <h1>Two categories. One answer.</h1>
        <p className="lede">
          Seven prompts, thirty seconds each. Everyone gets the same pairs today.
          Rarer answers score more. Play on your own, then send your score.
        </p>
        <form onSubmit={start} className="setup-form">
          <label>
            Your name
            <input name="name" placeholder="Ada" autoComplete="nickname" maxLength={24} />
          </label>
          <button className="primary" type="submit">Begin</button>
        </form>
        {error && <p className="error">{error}</p>}
        <Board day={day} board={board} />
      </main>
    );
  }

  const round = phase === "reveal" ? run.answers[run.answers.length - 1].round : run.answers.length;
  const prompt = run.prompts[Math.min(round, run.prompts.length - 1)];

  return (
    <main className="shell">
      <header className="bar">
        <p className="mark">Overlap</p>
        <p className="round">{phase === "results" ? "Score" : `Round ${round + 1} of ${run.prompts.length}`}</p>
        <div className="scores"><span className="live">{run.name} <strong>{run.score}</strong></span></div>
      </header>

      {phase === "answer" && (
        <AnswerTurn
          key={`${run.code}-${round}`}
          prompt={prompt}
          onSubmit={submit}
        />
      )}

      {phase === "reveal" && (
        <section className="reveal">
          <Categories prompt={run.prompts[run.answers[run.answers.length - 1].round]} />
          <ResultCard side={run.answers[run.answers.length - 1]} />
          <button className="primary" type="button" onClick={continueRun}>
            {run.done ? "See your score" : "Next round"}
          </button>
        </section>
      )}

      {phase === "results" && (
        <section className="reveal">
          <p className="kicker">{run.done ? run.day : "In progress"}</p>
          <h1>{run.score}</h1>
          <p className="lede">{run.name}</p>
          <ol className="log">
            {run.answers.map((answer) => (
              <li key={answer.round}>
                <span>Round {answer.round + 1}</span>
                <span>{answer.a} × {answer.b}</span>
                <span>{answer.canonical || answer.raw || "—"}</span>
                <span>{answer.points}</span>
              </li>
            ))}
          </ol>
          <div className="actions">
            {run.done && <button className="primary" type="button" onClick={copyScore}>{copied ? "Copied" : "Copy score"}</button>}
            <button className="ghost" type="button" onClick={playAgain}>{shared ? "Play today" : "Play again"}</button>
          </div>
          {error && <p className="error">{error}</p>}
          {!shared && <Board day={day || run.day} board={board} />}
        </section>
      )}
    </main>
  );
}

function Board({ day, board }) {
  return (
    <section className="today">
      <h2>Today{day ? ` · ${day}` : ""}</h2>
      {board.length === 0 ? (
        <p className="fine">No finished scores yet.</p>
      ) : (
        <ol className="board">
          {board.map((entry) => (
            <li key={entry.code}>
              <a href={`/s/${entry.code}`}>{entry.name}</a>
              <strong>{entry.score}</strong>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function Categories({ prompt }) {
  return (
    <div className="categories">
      <h2 className="sr-only">{prompt.line}</h2>
      <p>{prompt.a}</p>
      <span aria-hidden="true">×</span>
      <p>{prompt.b}</p>
    </div>
  );
}

function AnswerTurn({ prompt, onSubmit }) {
  const [value, setValue] = useState("");
  const [left, setLeft] = useState(SECONDS);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const valueRef = useRef("");
  const done = useRef(false);
  const onSubmitRef = useRef(onSubmit);
  onSubmitRef.current = onSubmit;

  useEffect(() => {
    const end = Date.now() + SECONDS * 1000;
    const id = window.setInterval(() => {
      const remain = Math.max(0, end - Date.now());
      setLeft(Math.ceil(remain / 1000));
      if (remain <= 0 && !done.current) {
        done.current = true;
        setBusy(true);
        onSubmitRef.current(valueRef.current).catch((err) => {
          done.current = false;
          setBusy(false);
          setError(err.message);
        });
      }
    }, 100);
    return () => window.clearInterval(id);
  }, []);

  function send(event) {
    event.preventDefault();
    if (done.current) return;
    done.current = true;
    setBusy(true);
    setError("");
    onSubmit(valueRef.current).catch((err) => {
      done.current = false;
      setBusy(false);
      setError(err.message);
    });
  }

  return (
    <section className="card play">
      <div className="who">
        <p className="kicker">Your answer</p>
        <p className={left <= 5 ? "clock low" : "clock"} aria-live="polite">{left}s</p>
      </div>
      <div className="timer" aria-hidden="true">
        <span style={{ transform: `scaleX(${left / SECONDS})` }} />
      </div>
      <Categories prompt={prompt} />
      <form onSubmit={send}>
        <label className="sr-only" htmlFor="answer">Your answer</label>
        <input
          id="answer"
          value={value}
          autoFocus
          autoComplete="off"
          autoCapitalize="words"
          maxLength={80}
          placeholder="One answer that fits both"
          onChange={(event) => {
            valueRef.current = event.target.value;
            setValue(event.target.value);
          }}
        />
        <button className="primary" type="submit" disabled={busy}>{busy ? "Saving…" : "Submit answer"}</button>
        {error && <p className="error dark">{error}</p>}
      </form>
    </section>
  );
}

function ResultCard({ side }) {
  const corrected = side.recognized && side.raw && side.raw.toLowerCase() !== side.canonical.toLowerCase();
  return (
    <article className="result solo">
      {side.recognized ? (
        <>
          <h2>{side.canonical}</h2>
          <p className={`tier tier-${side.tier}`}>{tierLabel(side.tier)}</p>
          {corrected && <p className="fine">Counted as {side.canonical}.</p>}
          <p className="gain">+{side.points}</p>
        </>
      ) : side.empty ? (
        <>
          <h2>—</h2>
          <p className="miss">No answer locked in.</p>
          <p className="gain">+0</p>
        </>
      ) : (
        <>
          <h2>{side.raw}</h2>
          <p className="miss">This demo doesn't recognize that answer. It may still be valid.</p>
          {side.examples?.length > 0 && <p className="examples">Other possible answers: {side.examples.join(", ")}.</p>}
          <p className="gain">+0</p>
        </>
      )}
    </article>
  );
}

function tierLabel(tier) {
  return { obvious: "Obvious", familiar: "Familiar", uncommon: "Uncommon", deep: "Deep cut" }[tier] || tier;
}

function scoreText(run) {
  const lines = run.answers.map((answer) => `${answer.round + 1}. ${answer.canonical || answer.raw || "—"} · ${answer.points}`);
  return `Overlap ${run.day}\n${run.name} · ${run.score}\n${lines.join("\n")}\n${window.location.origin}/s/${run.code}`;
}
