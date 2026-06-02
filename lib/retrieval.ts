import { knowledgeSources, KnowledgeSource } from "./knowledge";

const fillerWords = new Set([
  "a",
  "about",
  "an",
  "and",
  "are",
  "can",
  "do",
  "does",
  "for",
  "how",
  "i",
  "is",
  "it",
  "me",
  "of",
  "the",
  "to",
  "what",
  "with",
]);

function tokenize(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((token) => token && !fillerWords.has(token));
}

function scoreSource(questionTokens: string[], source: KnowledgeSource) {
  const searchableText = `${source.title} ${source.summary}`.toLowerCase();

  return questionTokens.reduce((score, token) => {
    if (source.keywords.includes(token)) {
      return score + 4;
    }

    if (searchableText.includes(token)) {
      return score + 1;
    }

    return score;
  }, 0);
}

export function retrieveSources(question: string) {
  const tokens = tokenize(question);
  const ranked = knowledgeSources
    .map((source) => ({ source, score: scoreSource(tokens, source) }))
    .sort((left, right) => right.score - left.score);

  const matches = ranked.filter(({ score }) => score > 0).slice(0, 3);

  if (matches.length > 0) {
    return matches.map(({ source }) => source);
  }

  // No keyword match. Refuse to answer with a generic source so the route
  // can show its "I do not have enough information" branch.
  return [];
}
