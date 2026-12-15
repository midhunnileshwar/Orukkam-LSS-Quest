// Run with node_modules/.bin/esbuild scripts/check-question-choices.js --bundle --platform=node | node
import assert from 'node:assert/strict';
import { QUESTIONS_DATA } from '../src/data/questions';
import { questionChoices } from '../src/utils/questionChoices';
import { learningNote, reviewAnswer } from '../src/utils/reviewAnswer';

const bank = Object.values(QUESTIONS_DATA).flatMap((levels) =>
  Object.values(levels).flatMap((level) => level.questions)
);
const original = JSON.stringify(bank);
const sorted = (items) => items.map((item) => JSON.stringify(item)).sort();
const clean = (text) =>
  text
    .toLowerCase()
    .replace(/[.,!?;:"']/g, '')
    .trim();

for (const question of bank) {
  let previous;
  for (let attempt = 0; attempt < 20; attempt++) {
    const { view, order } = questionChoices(question, previous);
    if (question.type === 'spot_the_error') {
      assert.equal(view.sentence, question.sentence);
      continue;
    }
    assert.ok(order, question.id);
    assert.notEqual(order, previous, question.id);
    previous = order;
    for (const key of ['options', 'words', 'emotions', 'items', 'scrambled', 'jumbled']) {
      if (question[key]) assert.deepEqual(sorted(view[key]), sorted(question[key]));
    }
    if (view.pairs) {
      const rights = view.pairs.map((pair) => pair.right);
      assert.deepEqual(sorted(view.rightItems), sorted(rights));
      assert.notDeepEqual(view.rightItems, rights);
    }
    if (view.counts) assert.deepEqual(sorted(view.counts), sorted([1, 2, 3, 4]));
    if (view.decisions) assert.deepEqual(sorted(view.decisions), sorted([false, true]));
    if (view.items)
      assert.notDeepEqual(
        view.items.map((item) => item.id),
        question.correctSequence
      );
    if (view.scrambled)
      assert.notEqual(view.scrambled.join('').toUpperCase(), question.correctWord.toUpperCase());
    if (view.jumbled)
      assert.notEqual(clean(view.jumbled.join(' ')), clean(question.correctSentence));
    for (const english of [true, false]) {
      assert.ok(reviewAnswer(view, english), question.id);
      assert.equal(reviewAnswer(view, english), reviewAnswer(question, english));
    }
  }
}
assert.equal(JSON.stringify(bank), original);
const custom = {
  options: [
    { id: 'a', text: 'Green' },
    { id: 'b', text: 'Blue' },
  ],
  correct: 'b',
  explanation: 'ശരിയായ ഉത്തരം: B',
};
assert.equal(learningNote(questionChoices(custom).view, true), 'Blue');
console.log('Checked 20 attempts for each of ' + bank.length + ' questions and a teacher import.');
