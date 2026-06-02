-- GlucoGuide Supabase schema.
-- Run this in the Supabase SQL editor before running `npm.cmd run ingest`.
-- It is safe to re-run; everything is idempotent.

create extension if not exists vector;

-- Top-level source documents. One row per CDC page or PDF.
create table if not exists public.documents (
  id text primary key,
  title text not null,
  publisher text not null,
  url text not null,
  updated date not null,
  created_at timestamptz not null default now()
);

-- Chunked passages extracted from each document.
-- The `tsv` column is populated by an insert/update trigger and powers
-- full-text search. The `embedding` column is reserved for an optional
-- semantic upgrade (e.g. all-MiniLM-L6-v2, 384 dimensions).
create table if not exists public.document_chunks (
  id bigserial primary key,
  document_id text not null references public.documents (id) on delete cascade,
  chunk_index integer not null,
  content text not null,
  token_count integer not null,
  tsv tsvector,
  embedding vector(384),
  created_at timestamptz not null default now(),
  unique (document_id, chunk_index)
);

create index if not exists document_chunks_tsv_idx
  on public.document_chunks using gin (tsv);

create index if not exists document_chunks_embedding_idx
  on public.document_chunks using ivfflat (embedding vector_cosine_ops) with (lists = 100);

-- Keep `tsv` in sync with `content`.
create or replace function public.document_chunks_tsv_update()
returns trigger
language plpgsql
as $$
begin
  new.tsv :=
    setweight(to_tsvector('english', coalesce(new.content, '')), 'A');
  return new;
end;
$$;

drop trigger if exists document_chunks_tsv_trigger on public.document_chunks;
create trigger document_chunks_tsv_trigger
  before insert or update of content on public.document_chunks
  for each row execute function public.document_chunks_tsv_update();

-- Hybrid retrieval. When the caller supplies a query embedding, blend it with
-- full-text ranking using a configurable weight (default 50/50). When no
-- embedding is provided we fall back to ts_rank only so the demo works on the
-- free tier without any embedding service.
create or replace function public.match_chunks (
  query_text text,
  query_embedding vector(384) default null,
  match_count integer default 4,
  embedding_weight double precision default 0.5
)
returns table (
  chunk_id bigint,
  document_id text,
  title text,
  publisher text,
  url text,
  updated date,
  content text,
  score double precision
)
language plpgsql
stable
as $$
declare
  tsq tsquery := websearch_to_tsquery('english', query_text);
begin
  return query
  with q as (
    select tsq as tsq
  ),
  ranked as (
    select
      c.id as chunk_id,
      c.document_id,
      d.title,
      d.publisher,
      d.url,
      d.updated,
      c.content,
      (
        ts_rank_cd(
          setweight(to_tsvector('english', d.title), 'A') || c.tsv,
          q.tsq
        )
        +
        case
          when c.embedding is not null and query_embedding is not null then
            (1 - (c.embedding <=> query_embedding)) * embedding_weight
          else 0
        end
      ) as score
    from public.document_chunks c
    join public.documents d on d.id = c.document_id
    cross join q
    where
      (setweight(to_tsvector('english', d.title), 'A') || c.tsv) @@ q.tsq
      or (c.embedding is not null and query_embedding is not null)
  )
  select *
  from ranked
  where score > 0
  order by score desc
  limit match_count;
end;
$$;

-- The service_role key bypasses RLS, but the anon key should not read these
-- tables directly. Lock them down defensively.
alter table public.documents enable row level security;
alter table public.document_chunks enable row level security;

-- No policies = no anon access. Service role bypasses RLS for the server.
