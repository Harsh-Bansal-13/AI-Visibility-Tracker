function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function countOccurrences(text, word) {
  const escaped = escapeRegex(word);
  const regex = new RegExp(`\\b${escaped}\\b`, "g");
  const matches = text.match(regex);
  return matches ? matches.length : 0;
}

function firstIndex(text, word) {
  const escaped = escapeRegex(word);
  const regex = new RegExp(`\\b${escaped}\\b`);
  const match = text.match(regex);
  return match ? match.index : -1;
}

module.exports = { normalize, countOccurrences, firstIndex };