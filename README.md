# Omosa（重さ）

A tool for customer support teams. An AI reads every message a company receives and puts the most harmful problem at the top, even when the customer writes politely. Japanese and English.

**Try it: https://chehakmiglani.github.io/omosa/**

- **Before and after:** the same 7 messages in an ordinary inbox and in Omosa.
- **Test result:** 30 test messages before and after sorting. All 16 serious ones land in the first 17 places, whatever order they arrive in.
- **How it decides:** follow one message through 8 steps, with the matched words, the reasons and the code. Type your own message to run the rules in your browser. Nothing you type leaves the page.
- **Attack tests:** 50 attacks with and without defences, 12 later attacks, and the 4 that still get through.
- **Limits:** where the AI was wrong, and what the results do not show.

## Where the data comes from

`evidence.json` is generated from the full app's test records and source files. The labels are recorded answers from `openai/gpt-oss-120b`. The attack tests used a stand-in model that obeys every attacker, so they measure the other defences. The messages, correct answers and attacks were written by an AI, and no real support team has used Omosa.

What you type is judged by JavaScript ports of the full app's Python rules (`engine.js`, `sort.js`), not by an AI. On 20 new tickets these rules got both category and urgency right for 5.

The full app (FastAPI, PostgreSQL with pgvector, React) is built but not public. Its design and test results: https://chehakmiglani.github.io/ticket-triage/

Run it locally with `python -m http.server`, then open http://localhost:8000.

Fonts: BIZ UDPGothic and IBM Plex Mono, SIL Open Font License (`fonts/omosa`).
