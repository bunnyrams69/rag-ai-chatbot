import { createClient, SupabaseClient } from "@supabase/supabase-js";

export type Source = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  updated: string;
  content: string;
  score: number;
};

let cachedClient: SupabaseClient | null = null;

export function isDbConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function getSupabase(): SupabaseClient {
  if (cachedClient) {
    return cachedClient;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local.",
    );
  }

  cachedClient = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return cachedClient;
}

export async function retrieveChunks(
  question: string,
  limit = 4,
): Promise<Source[]> {
  const client = getSupabase();

  const { data, error } = await client.rpc("match_chunks", {
    query_text: question,
    match_count: limit,
  });

  if (error) {
    throw new Error(`Supabase match_chunks failed: ${error.message}`);
  }

  return (data ?? []).map((row: {
    document_id: string;
    title: string;
    publisher: string;
    url: string;
    updated: string;
    content: string;
    score: number;
  }) => ({
    id: row.document_id,
    title: row.title,
    publisher: row.publisher,
    url: row.url,
    updated: row.updated,
    content: row.content,
    score: Number(row.score ?? 0),
  }));
}
