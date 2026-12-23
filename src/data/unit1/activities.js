// Each entry has a Malayalam version and an optional English-medium version.
// The answer ID stays with the choice when the quiz shuffles the display.
export const local = (value, en) => {
  const [ml, english] = String(value).split('|');
  return en && english ? english : ml;
};

export function choice(text, answers, explanation, diagram) {
  return {
    type: 'mcq',
    text,
    explanation,
    diagram,
    options: answers.map((value, index) => ({ id: 'abcd'[index], text: String(value) })),
    correct: 'a',
  };
}

export function truth(statement, isTrue, explanation, diagram) {
  return { type: 'true_false_swipe', statement, isTrue, explanation, diagram };
}

export function arrange(title, steps, explanation) {
  const items = steps.map((text, i) => ({ id: String.fromCharCode(65 + i), text }));
  return {
    type: 'sequence_builder',
    hideIds: true,
    title,
    items,
    correctSequence: items.map((item) => item.id),
    explanation,
  };
}

export function match(title, rows, explanation) {
  return {
    type: 'match_the_following',
    title,
    pairs: rows.map(([left, right]) => ({ left, right })),
    explanation,
  };
}

export function unit(subject, title, lessons, makeQuestions) {
  return Object.fromEntries(
    lessons.map((lesson, i) => {
      const ml = makeQuestions(lesson, i, false);
      const en = subject === 'malayalam' ? null : makeQuestions(lesson, i, true);
      ml.forEach((q, j) => {
        if (q.type === 'true_false_swipe') {
          q.instruction = 'ശരിയോ തെറ്റോ?';
          if (en) en[j].instruction = 'True or false?';
        }
      });
      const heading = (english) =>
        [local(title, english), i + 1, local(lesson[0], english)].join(' · ');
      const questions = ml.map((q, j) => ({
        ...q,
        id: subject + '_u1_l' + (i + 1) + '_q' + (j + 1),
        language: subject === 'malayalam' ? 'ml' : undefined,
        englishVersion: en?.[j],
      }));
      return [i + 1, { unit: 1, title: heading(false), titleEn: heading(true), questions }];
    })
  );
}

// Mark the missing words inline so each language can use its own word order.
function fill(sentence, distractor, en) {
  const words = [];
  const text = sentence.replace(/\[([^\]]+)\]/g, (_, word) => '(' + words.push(word) + ')');
  return {
    type: 'drag_and_drop',
    text,
    instruction: en ? 'Complete the sentences.' : 'വിട്ടുപോയ പദങ്ങൾ ചേർക്കൂ.',
    correctAnswers: Object.fromEntries(words.map((word, i) => [i + 1, word])),
    options: [...words, distractor],
    explanation: sentence.replace(/\[(.*?)\]/g, '$1'),
  };
}

export function readingUnit(subject, title, lessons, checks, gaps) {
  return unit(subject, title, lessons, ([topic, facts, ...challenges], index, en) => {
    const t = (value) => local(value, en);
    const pairs = (rows) => rows.map((row) => row.map(t));
    const deck = pairs(facts);
    const q = deck.map(([answer, clue], i) => {
      const reverse = i === 2 || i === 5;
      const candidates = [0, 1, 3, 4].map(
        (offset) => deck[(i + offset) % deck.length][reverse ? 1 : 0]
      );
      return choice(
        reverse
          ? t(topic) + ' · ' + answer + t(' — ചേരുന്ന സൂചന ഏത്?| — Which clue fits?')
          : t('കണ്ടെത്തൂ|Find the answer') + ' · ' + clue,
        candidates,
        answer + ' — ' + clue
      );
    });
    const [first, second] = challenges.map((row) => {
      const [prompt, ...parts] = row.map(t);
      const note = parts.pop();
      if (prompt.startsWith('>')) return arrange(prompt.slice(1), parts, note);
      return choice(prompt, parts, note);
    });
    const old = lessons[Math.max(0, index - 1)];
    const review = pairs(old[1]);
    const [statement, valid, reason] = checks[index];
    const check = truth(t(statement), valid, t(reason));
    const gap = gaps[index + 1];
    if (gap) q[5] = fill(t(gap[0]), t(gap[1]), en);
    const links = match(
      t(old[0]) +
        (index ? t(' · യോജിപ്പിക്കൂ| · Match the pairs') : t(' · ആദ്യ ജോഡികൾ| · First pairs')),
      index ? review.slice(0, 3) : review.slice(3),
      t(
        'ഇടത്തെ വാക്ക് വായിച്ച് വലത്തെ സൂചനയുമായി ബന്ധിപ്പിക്കൂ.|Read each word on the left and look for its clue on the right.'
      )
    );
    return [q[0], q[1], first, q[2], check, q[3], q[4], links, q[5], second];
  });
}
