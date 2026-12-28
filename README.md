# Omosa（重さ）

A support inbox where the bigger the harm, the bigger the block. Japanese and English.

**Try it: https://chehakmiglani.github.io/omosa/**

Select a block to answer it, or write a message and watch its block grow or shrink as you type. Nothing you type leaves the page.

- A block's area is proportional to its urgency (a squarified treemap in plain JavaScript).
- The rules for hiding personal data, detecting prompt injection and searching articles are JavaScript ports of the full app's Python rules.
- The seven tickets in the inbox are made up. Their labels and drafts are recorded answers from `openai/gpt-oss-120b`; text in the other language is a translation, and the block headings were shortened by hand.
- Messages you write are weighed by the full app's keyword rules, not by an AI. On 20 new tickets these got both labels right for 5.

The full app (FastAPI, PostgreSQL with pgvector, React) is built but not public. Its design, code excerpts and test results: https://chehakmiglani.github.io/ticket-triage/

Run it locally with `python -m http.server`, then open http://localhost:8000.

Heading font: Dela Gothic One, SIL Open Font License (`fonts/dela/LICENSE`).
