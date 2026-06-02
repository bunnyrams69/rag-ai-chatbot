# Medical RAG Chatbot Build Plan

## Default Architecture

```text
Approved public medical documents
  -> ingestion script
  -> clean text and metadata
  -> chunks
  -> embeddings
  -> Supabase Postgres with pgvector

User question
  -> server API route
  -> question embedding
  -> similarity search
  -> top source chunks
  -> LLM prompt with safety rules
  -> cited answer in the web UI
```

## Tools

| Need | Recommended tool | Why |
| --- | --- | --- |
| App | Next.js with TypeScript | One project for UI and server routes |
| Styling | Tailwind CSS | Fast portfolio-quality interface |
| Database | Supabase Postgres with pgvector | Hosted database and vector search without local Docker |
| Ingestion | Node.js script | Node is already installed locally |
| LLM | Decide after questionnaire | Generates an answer only from retrieved context |
| Embeddings | Decide after questionnaire | Converts chunks and questions into searchable vectors |
| Deployment | Vercel and Supabase | Simple hosted demo stack |
| Version control | Git and GitHub | Required for a professional portfolio workflow |

## Steps

### 0. Lock The MVP

Choose one medical niche, one audience, public data sources, providers, and a low monthly budget. A narrow assistant looks more credible than a chatbot that claims to know all medicine.

### 1. Finish Machine Setup

Install Git for Windows. Keep the first version Node-only so Python and Docker are optional. Confirm Claude Code login by running `claude`.

### 2. Scaffold The Web App

Create a Next.js TypeScript app with a landing page, chat panel, source cards, medical limitation notice, and an API route. At this point the chat UI can use mock answers.

### 3. Create The Vector Database

Create a Supabase project, enable `pgvector`, and add a table for text chunks, source metadata, and embeddings. Add a SQL similarity-search function. Keep service credentials on the server only.

### 4. Prepare Approved Documents

Collect a small set of authoritative public pages or PDFs for the chosen niche. Store title, URL, publisher, retrieval date, and document type. Start with roughly 10 to 25 documents.

### 5. Build Ingestion

The ingestion script extracts text, removes noisy formatting, splits text into overlapping chunks, creates embeddings, and inserts chunks into Supabase. Re-ingestion should replace outdated chunks for the same source.

### 6. Build Retrieval

For each user question, generate a question embedding and retrieve the most similar chunks. Return only a small top set so prompts stay grounded and API costs stay low.

### 7. Generate Grounded Answers

Send the question and retrieved chunks to the LLM. The prompt requires citations, allows "I do not have enough information," and forbids unsupported medical claims.

### 8. Add Safety Behavior

Add a visible informational-use notice, an emergency redirect, refusal rules for diagnosis and personalized treatment, and input guidance that tells users not to enter personal health information.

### 9. Evaluate

Create a small test set with answerable questions, unanswerable questions, unsafe requests, and emergency-language cases. Check citation correctness and whether the assistant refuses when it should.

### 10. Deploy And Present

Deploy the app to Vercel, keep secrets in environment variables, and add a portfolio case study showing the architecture, safety decisions, screenshots, and evaluation results.

## Token-Saving Workflow In Claude Code

1. Ask for one phase at a time.
2. Include the exact acceptance criteria in each prompt.
3. Use `/usage` occasionally and `/clear` between unrelated tasks.
4. Use `/compact Keep decisions, changed files, test failures, and the next task` before the context grows large.
5. Prefer Sonnet for implementation. Reserve Opus for a difficult architecture or debugging pass.
6. Do not ask Claude to scan the whole repository after the structure is known.
