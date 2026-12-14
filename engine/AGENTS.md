# AGENTS.md — content engine

Extra rules for work in `engine/`. The root `AGENTS.md` still applies.

- The engine is a command-line tool run by the founder, not a web service.
- Pipeline: import guide → collect sources → tag concepts → plan bank → generate → code checks → second-model checks → regenerate or drop → founder review → publish. See "Content engine" in `docs/plan.md`.
- Claude API generates; OpenAI API checks. Never let the same model both write and check a question.
- Every generated question must cite source chunk ids; the code check verifies each quoted passage exists in its chunk.
- A failed question is regenerated at most twice with the checker's notes, then dropped.
- Nothing is published without a row in `question_reviews` from the founder.
- Prompts live in `engine/prompts/` and are versioned. Any prompt change must be run against the 30 gold questions before merging.
- Questions are always original. Never generate from, or store, "recalled" exam content.
- Log the model, prompt version and token cost of every call, so the cost per approved question can be tracked.
