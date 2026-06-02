/**
 * scripts/ingest.ts
 *
 * Loads the curated source list from `lib/knowledge.ts`, chunks the full
 * `content` of each source into overlapping passages, and upserts the
 * results into Supabase (`documents` and `document_chunks` tables created by
 * `supabase/schema.sql`).
 *
 * Usage:
 *   1. Run `supabase/schema.sql` in the Supabase SQL editor.
 *   2. Fill NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local.
 *   3. `npm.cmd run ingest`
 */

import "dotenv/config";
import { createClient } from "@supabase/supabase-js";
import { knowledgeSources } from "../lib/knowledge";

const CHUNK_SIZE = 600;
const CHUNK_OVERLAP = 100;
const MAX_CHUNK_SIZE = 900;

type Chunk = { chunk_index: number; content: string; token_count: number };

function chunkText(text: string): Chunk[] {
  const normalised = text.replace(/\s+/g, " ").trim();
  if (!normalised) {
    return [];
  }

  const chunks: Chunk[] = [];
  let cursor = 0;
  let index = 0;

  while (cursor < normalised.length) {
    const end = Math.min(cursor + CHUNK_SIZE, normalised.length);
    let slice = normalised.slice(cursor, end);

    if (end < normalised.length) {
      const lastBreak = Math.max(
        slice.lastIndexOf(". "),
        slice.lastIndexOf("? "),
        slice.lastIndexOf("! "),
      );
      if (lastBreak > CHUNK_SIZE * 0.5) {
        slice = slice.slice(0, lastBreak + 1);
      }
    }

    const trimmed = slice.trim();
    if (trimmed) {
      chunks.push({
        chunk_index: index++,
        content: trimmed,
        token_count: trimmed.split(/\s+/).length,
      });
    }

    if (trimmed.length >= MAX_CHUNK_SIZE) {
      cursor = cursor + trimmed.length;
    } else {
      cursor = end;
    }

    cursor = Math.max(cursor, cursor - CHUNK_OVERLAP);

    if (cursor >= normalised.length) {
      break;
    }
  }

  return chunks;
}

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    console.error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local.",
    );
    process.exit(1);
  }

  const client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  console.log(`Ingesting ${knowledgeSources.length} source(s) into Supabase…`);

  for (const source of knowledgeSources) {
    const chunks = chunkText(source.content);

    const { error: docError } = await client.from("documents").upsert(
      {
        id: source.id,
        title: source.title,
        publisher: source.publisher,
        url: source.url,
        updated: source.updated,
      },
      { onConflict: "id" },
    );

    if (docError) {
      throw new Error(`Failed to upsert document ${source.id}: ${docError.message}`);
    }

    const { error: deleteError } = await client
      .from("document_chunks")
      .delete()
      .eq("document_id", source.id);

    if (deleteError) {
      throw new Error(
        `Failed to clear chunks for ${source.id}: ${deleteError.message}`,
      );
    }

    if (chunks.length === 0) {
      console.warn(`  - ${source.id}: no content, skipped.`);
      continue;
    }

    const { error: chunkError } = await client.from("document_chunks").insert(
      chunks.map((chunk) => ({
        document_id: source.id,
        chunk_index: chunk.chunk_index,
        content: chunk.content,
        token_count: chunk.token_count,
      })),
    );

    if (chunkError) {
      throw new Error(
        `Failed to insert chunks for ${source.id}: ${chunkError.message}`,
      );
    }

    console.log(
      `  - ${source.id}: ${chunks.length} chunk(s) (${chunks
        .map((c) => c.token_count)
        .join(", ")})`,
    );
  }

  console.log("Done. Run `select count(*) from document_chunks;` in Supabase to verify.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
