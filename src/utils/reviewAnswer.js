export function reviewAnswer(q, english) {
  if (!q) return '';
  if (q.correctAnswers) {
    return Object.entries(q.correctAnswers)
      .map(([slot, ans]) => `(${slot}) ${ans}`)
      .join(', ');
  }
  if (q.correctSequence) {
    return q.correctSequence
      .map((id) => q.items?.find((item) => item.id === id)?.text || id)
      .join(' → ');
  }
  if (q.correctPairs) {
    return Object.entries(q.correctPairs)
      .map(([k, v]) => `${k} = ${v}`)
      .join(', ');
  }
  if (q.pairs) {
    return q.pairs.map((p) => `${p.left} = ${p.right}`).join(', ');
  }
  if (typeof q.isTrue === 'boolean')
    return q.isTrue ? (english ? 'True' : 'ശരി') : english ? 'False' : 'തെറ്റ്';
  if (q.syllablesCount)
    return `${q.word} · ${q.syllablesCount} ${
      english ? (q.syllablesCount === 1 ? 'clap' : 'claps') : 'കൈയടി'
    }`;
  if (q.correctReplacement) return `${q.wrongWord} → ${q.correctReplacement}`;
  if (q.missingLetter || q.oddOne || q.correctWord)
    return q.missingLetter || q.oddOne || q.correctWord;
  if (q.emotions) return q.emotions.find((emotion) => emotion.id === q.correct)?.label || q.correct;
  if (q.targetWord) {
    return q.targetWord;
  }
  if (q.correctSentence) {
    return q.correctSentence;
  }
  if (q.correctLetter) {
    return q.correctLetter;
  }
  if (q.syllables) {
    return `${q.word} (${q.syllables} syllables)`;
  }
  if (Array.isArray(q.options)) {
    const found = q.options.find((o) =>
      typeof o === 'object' && o !== null ? o.id === q.correct : o === q.correct
    );
    if (found) {
      return typeof found === 'object' ? found.text || found.id : found;
    }
  }
  return q.correct || '';
}
