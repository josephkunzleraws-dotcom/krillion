# Krillion clone

A small unofficial browser clone of [Krillion](https://krillion.io/), the daily dive where rarer answers sink you deeper.

This is a fan project. It is not the official game, and it does not use Krillion’s prompts, answer lists, or art.

## Play

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Rules

- Seven prompts, the same set for everyone on a given day.
- You get a short countdown, then 25 seconds to name one thing.
- The first accepted answer locks the prompt. A miss can be retried until the clock runs out.
- Rarer answers score more. Each point is 10 metres. 700 points is the trench.
- One scored dive per day is saved in this browser. Practice dives are unlimited and are not saved as the daily.

Answers come from a short homemade list, so plenty of real-world answers will miss. That is expected.
