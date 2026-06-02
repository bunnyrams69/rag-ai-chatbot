# GlucoGuide — Embeddable Diabetes Education RAG

A medical RAG chatbot that answers general diabetes questions from a curated CDC knowledge base, cites every source, and refuses diagnosis or personalised treatment. Ships with two surfaces:

- A **standalone web app** at `/` for direct use.
- An **embeddable chat widget** (`/embed` + `/widget.js`) that customers drop into their own product with a single `<script>` tag.

## Local Setup

```powershell
npm.cmd install
npm.cmd run dev
```

Open:

- `http://localhost:3000/` — standalone app.
- `http://localhost:3000/embed` — chat panel that fits inside a 380×600 iframe.
- `http://localhost:3000/test-embed.html` — host page that loads the widget.

## How It Works

1. The user types a question in the standalone page or in an embedded widget iframe.
2. The Next.js API route runs the safety layer:
   - Empty or >500 chars → 400.
   - Emergency language (`chest pain`, `unconscious`, `ketoacidosis`, …) → "call 911" reply, no sources.
   - Personal-advice language (`change my … dose`, `diagnose me`, …) → "I cannot diagnose" reply.
3. The route retrieves supporting passages:
   - **Supabase** — when `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set, the route calls the `match_chunks` RPC, which combines Postgres full-text search with an optional pgvector embedding.
   - **Local fallback** — otherwise the route uses the keyword index in `lib/retrieval.ts` over the same six CDC sources.
4. The route generates the answer:
   - **OpenRouter (Claude)** — when `ENABLE_OPENROUTER=true` and `OPENROUTER_API_KEY` are set, the route calls the OpenRouter chat completions endpoint with a Claude model. The system prompt asks for a warm, structured, clinician-style answer that cites the retrieved chunks with bracketed numbers and refuses diagnosis.
   - **Local** — otherwise the route returns the highest-ranked source content (with the dry "CDC says…" openers softened) plus a warm "your health care team is the right next step" close.
5. The UI renders the answer, shows a numbered list of source links, and appends the message to the chat.

## Switching On Real Retrieval And Claude API

1. Create a free project at <https://supabase.com>.
2. In the SQL editor, run `supabase/schema.sql`. It creates the `documents` and `document_chunks` tables, a `tsvector` trigger, the `match_chunks` RPC, and (optionally) the `pgvector` extension and `embedding vector(384)` column for a future semantic upgrade.
3. Create an account at <https://openrouter.ai> and pick a Claude model (start with `anthropic/claude-3.5-haiku`). Add the keys to `.env.local`:

   ```text
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=...
   OPENROUTER_API_KEY=sk-or-...
   ENABLE_OPENROUTER=true
   OPENROUTER_MODEL=anthropic/claude-3.5-haiku
   ```

4. Populate the chunk table:

   ```powershell
   npm.cmd run ingest
   ```

5. Restart `npm.cmd run dev`. The chat route will now retrieve from Supabase and call Claude through OpenRouter by default; if either call fails, it logs the error and falls back to local mode so the demo never breaks.

## Embedding The Widget On A Customer Site

```html
<script>
  window.GlucoGuide = { appUrl: "https://glucoguide.example.com" };
</script>
<script src="https://glucoguide.example.com/widget.js" defer></script>
```

The widget injects a floating launcher in the bottom-right corner. Clicking it opens an iframe that loads `/embed` and runs the same `/api/chat` endpoint. The iframe sandbox prevents host-page styles from leaking in.

Configuration options on `window.GlucoGuide`:

| Key | Default | Meaning |
| --- | --- | --- |
| `appUrl` | current origin | Base URL of the deployed GlucoGuide app. |
| `position` | `bottom-right` | `bottom-right` or `bottom-left`. |
| `theme` | `light` | Reserved for a future dark theme. |

## Project Layout

```
app/
  page.tsx          # standalone chat UI
  embed/page.tsx    # iframe-friendly chat UI
  api/chat/route.ts # safety + retrieval + Claude call
  globals.css       # design tokens + app + embed styles
lib/
  knowledge.ts      # curated CDC source list (single source of truth)
  retrieval.ts      # local keyword fallback
  db.ts             # Supabase client + retrieveChunks()
supabase/
  schema.sql        # documents, document_chunks, match_chunks RPC
scripts/
  ingest.ts         # chunked upload of lib/knowledge.ts into Supabase
public/
  widget.js         # floating launcher injected on customer sites
  test-embed.html   # host-page test rig
```

## Safety Boundaries (Enforced In Code)

- **No PHI**: the UI tells users not to share personal health information, and the API never asks for it.
- **No diagnosis or personalised treatment**: the personal-advice matcher blocks questions like "should I change my dose" or "can you diagnose me".
- **Emergency redirect**: a hard-coded list of urgent-symptom terms forces a "call 911" reply that bypasses retrieval and the LLM.
- **Grounded answers only**: the Claude system prompt requires bracketed citations and forbids unsupported claims; the local fallback always shows the source title and URL.
- **Defence in depth**: when retrieval returns nothing, the API replies "I do not have enough information" rather than fabricating an answer.

## Token-Saving Workflow

1. Run one phase at a time.
2. Keep Claude API off (`ENABLE_ANTHROPIC_API=false`) when you are not testing the LLM path.
3. Re-run `npm.cmd run ingest` only when the source list changes.
4. Use the local fallback when iterating on UI or styling to avoid network calls.

## Local Setup Status

Verified on this machine:

- Node.js: `v24.16.0`
- npm: `11.13.0` through `npm.cmd`
- Next.js: `16.2.7` (installed via `npm.cmd install`)
- VS Code: installed
- Git: `2.54.0.windows.1`

PowerShell blocks the `npm.ps1` wrapper. Use `npm.cmd` in PowerShell until the execution policy is changed.

## Next Step

Create a free Supabase project, paste the connection values into `.env.local`, and run `npm.cmd run ingest` to switch from the local keyword index to real Postgres retrieval.
