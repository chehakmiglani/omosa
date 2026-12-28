# Kikubari（気配り）

A support inbox that sorts messages by the harm being done, not by how urgent they sound. Japanese and English.

**Try it: https://chehakmiglani.github.io/kikubari/**

Send a message as a customer, then answer it as the support agent. Nothing you type leaves the page.

- The rules for hiding personal data, detecting prompt injection and searching articles are JavaScript ports of the full app's Python rules.
- The seven tickets in the inbox are made up. Their labels and drafts are recorded answers from `openai/gpt-oss-120b`; text in the other language is a translation.
- Tickets you send are sorted by the full app's keyword rules, not by an AI. On 20 new tickets these got both labels right for 5.

The full app (FastAPI, PostgreSQL with pgvector, React) is built but not public. Its design, code excerpts and test results: https://chehakmiglani.github.io/ticket-triage/

Run it locally with `python -m http.server`, then open http://localhost:8000.
