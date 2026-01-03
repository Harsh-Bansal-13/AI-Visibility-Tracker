function normalize(text) {
  return text.toLowerCase();
}

function countOccurrences(text, word) {
  return text.split(word).length - 1;
}

function firstIndex(text, word) {
  return text.indexOf(word);
}

module.exports = { normalize, countOccurrences, firstIndex };
