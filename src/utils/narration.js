// Rank only voices for the requested language. Prefer natural voices within each accent.
export function selectVoice(voices, language) {
  const english = language.startsWith('en');
  let best;
  let bestRank = -1;
  for (const voice of voices) {
    const tag = (voice.lang || '').toLowerCase().replace(/_/g, '-');
    if (tag.split('-')[0] !== (english ? 'en' : 'ml')) continue;
    const name = voice.name || '';
    let rank = 0;
    if (english && (/^en-in\b/.test(tag) || /\b(india|indian)\b/i.test(name))) rank = 20;
    else if (
      english &&
      (/^en-(gb|uk)\b/.test(tag) || /\b(british|united kingdom|uk)\b/i.test(name))
    )
      rank = 10;
    if (/natural|neural|premium|enhanced/i.test(name)) rank += 4;
    if (voice.default) rank++;
    if (rank > bestRank) {
      best = voice;
      bestRank = rank;
    }
  }
  return best;
}

export function questionNarration(q) {
  if (!q) return '';
  const instructions = {
    syllable_claps: 'Listen to the word. How many claps can you hear?',
    missing_letter: 'Which letter is missing?',
    emotion_slider: 'How does the character feel?',
    spot_the_error: 'Which word needs to change?',
    word_magnets: 'Put the words in order.',
    true_false_swipe: 'Is this true or false?',
  };
  const prompt = q.instruction || q.title || instructions[q.type];
  const parts = [prompt, q.prompt || q.text || q.sentence || q.statement || q.clue];
  if (q.word) parts.push(q.word);
  if (q.incompleteWord)
    parts.push(
      q.incompleteWord
        .trim()
        .split(/\s+/)
        .map((letter) => (letter === '_' ? 'blank' : letter))
        .join(', ')
    );
  if (Array.isArray(q.pairs)) parts.push(q.pairs.map((pair) => pair.left).join(', '));
  if (q.scrambled) parts.push(Array.isArray(q.scrambled) ? q.scrambled.join(', ') : q.scrambled);
  for (const list of [q.words, q.jumbled, q.items]) {
    if (Array.isArray(list))
      parts.push(list.map((item) => (typeof item === 'string' ? item : item.text)).join(', '));
  }
  return parts
    .filter(Boolean)
    .join('. ')
    .replace(/_{2,}/g, '…')
    .replace(/([!?.:])\./g, '$1');
}
