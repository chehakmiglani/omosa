# Omosa（重さ）

A support inbox that weighs messages by the harm being done, not by how urgent they sound. Japanese and English.

**Try it: https://chehakmiglani.github.io/omosa/**

Type a message and the needle of a shop scale moves. Send it, and it lands in the inbox as a weight: the bigger the weight, the greater the harm. Select a weight to answer it. Nothing you type leaves the page.

- The needle is a damped spring in plain JavaScript. The rules pick the zone (low, normal, high, critical), and more signal words push it further inside that zone.
- The rules for hiding personal data, detecting prompt injection and searching articles are JavaScript ports of the full app's Python rules.
- The seven tickets in the inbox are made up. Their labels and drafts are recorded answers from `openai/gpt-oss-120b`; text in the other language is a translation, and the headings were shortened by hand.
- Messages you write are weighed by the full app's keyword rules, not by an AI. On 20 new tickets these got both labels right for 5.

The full app (FastAPI, PostgreSQL with pgvector, React) is built but not public. Its design, code excerpts and test results: https://chehakmiglani.github.io/ticket-triage/

Run it locally with `python -m http.server`, then open http://localhost:8000.

Font: Zen Maru Gothic, SIL Open Font License (`fonts/maru/LICENSE`).
