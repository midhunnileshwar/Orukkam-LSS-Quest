// Only permute the presentation. Answer IDs, slot numbers and the source bank stay intact.
function shuffle(values) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const words = (text) =>
  text
    .toLowerCase()
    .replace(/[.,!?;:"']/g, '')
    .trim();
const signature = (values) => JSON.stringify(values.map((value) => value.id ?? value));

function deal(values, previous, solved = () => false) {
  // Bound retries for repeated letters or teacher questions with only one possible layout.
  let order = shuffle(values);
  for (let i = 0; i < 12; i++) {
    if (!solved(order) && signature(order) !== previous) return order;
    order = shuffle(values);
  }
  for (let i = 0; i < values.length; i++) {
    if (!solved(order) && signature(order) !== previous) return order;
    order.push(order.shift());
  }
  return solved(order) ? [...values] : order;
}

export function questionChoices(question, previous) {
  if (!question) return {};
  const view = { ...question };
  let key = ['options', 'words', 'emotions', 'items', 'scrambled', 'jumbled'].find((field) =>
    Array.isArray(question[field])
  );
  if (question.type === 'syllable_claps') {
    key = 'counts';
    view.counts = [1, 2, 3, 4];
  } else if (question.type === 'true_false_swipe') {
    key = 'decisions';
    view.decisions = [false, true];
  } else if (question.pairs) {
    key = 'rightItems';
    view.rightItems = question.pairs.map((pair) => pair.right);
  }
  // Spot-the-error sentences must retain their grammar.
  if (!key) return { view };
  const solved = (order) => {
    switch (key) {
      case 'rightItems':
        return order.every((item, i) => item === question.pairs[i].right);
      case 'items':
        return order.every((item, i) => item.id === question.correctSequence?.[i]);
      case 'scrambled':
        return order.join('').toUpperCase() === question.correctWord?.toUpperCase();
      case 'jumbled':
        return words(order.join(' ')) === words(question.correctSentence || '');
      default:
        return false;
    }
  };
  view[key] = deal(view[key], previous, solved);
  return { view, order: signature(view[key]) };
}
