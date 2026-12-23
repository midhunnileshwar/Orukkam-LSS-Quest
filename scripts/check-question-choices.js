// Run with node_modules/.bin/esbuild scripts/check-question-choices.js --bundle --platform=node | node
import assert from 'node:assert/strict';
import {
  QUESTIONS_DATA,
  extraPractice,
  getLevelCount,
  getQuestionsForLevel,
  levelTarget,
  unitProgressKey,
} from '../src/data/questions';
import { questionChoices } from '../src/utils/questionChoices';
import { learningNote, reviewAnswer } from '../src/utils/reviewAnswer';

const bank = [...Object.values(QUESTIONS_DATA), ...Object.values(extraPractice)].flatMap((levels) =>
  Object.values(levels).flatMap((level) => level.questions)
);
// Check both language variants at the same IDs, including the illustrated variants
// of questions with the same wording but different measurements or arrangements.
globalThis.localStorage = { getItem: () => null };
for (const subject of ['malayalam', 'evs', 'maths']) {
  assert.equal(getLevelCount(subject), 20);
  assert.equal(levelTarget(subject, 1), levelTarget(subject, 10));
  assert.notEqual(unitProgressKey(subject), subject);
  const previous = getQuestionsForLevel(subject, levelTarget(subject, 1));
  const expected = Object.values(extraPractice[subject]).flatMap((level) =>
    level.questions.map((q) => q.id)
  );
  assert.deepEqual(previous.questions.map((q) => q.id).sort(), expected.sort());
  assert.equal(previous.title, 'എക്സ്ട്രാ ചോദ്യങ്ങൾ');
  globalThis.localStorage.getItem = () =>
    JSON.stringify({
      [subject]: { 1: { questions: [{ id: 'custom' }] }, 9: { questions: [{ id: 'late' }] } },
    });
  const pooled = getQuestionsForLevel(subject, 'extra', 'english');
  assert.equal(pooled.title, 'Extra questions');
  assert.deepEqual(
    pooled.questions.map((q) => q.id).sort(),
    [...expected, 'custom', 'late'].sort()
  );
  globalThis.localStorage.getItem = () => null;
  const ids = new Set();
  const prompts = { malayalam: new Set(), english: new Set() };
  for (let i = 1; i <= 20; i++) {
    const ml = getQuestionsForLevel(subject, i);
    const en = getQuestionsForLevel(subject, i, 'english');
    assert.equal(ml.questions.length, 10);
    assert.deepEqual(
      ml.questions.map((q) => q.id),
      en.questions.map((q) => q.id)
    );
    if (subject === 'malayalam') assert.deepEqual(en.questions, ml.questions);
    else {
      assert.doesNotMatch(JSON.stringify(en.questions), /[\u0D00-\u0D7F]/);
      bank.push(...en.questions);
    }
    for (const [language, level] of Object.entries({ malayalam: ml, english: en })) {
      for (const q of level.questions) {
        ids.add(q.id);
        const prompt = q.text || q.statement || q.title;
        assert.ok(prompt && q.explanation, q.id);
        assert.ok(!JSON.stringify(q).includes('|'), q.id);
        prompts[language].add(JSON.stringify([prompt, q.diagram]));
        if (q.options) {
          const choices = q.options.map((opt) => opt.text ?? opt);
          assert.equal(new Set(choices).size, choices.length, q.id);
          if (q.correctAnswers) {
            assert.equal(q.text.match(/\(\d+\)/g).length, Object.keys(q.correctAnswers).length);
            for (const word of Object.values(q.correctAnswers))
              assert.ok(choices.includes(word), q.id);
          } else assert.equal(q.options.filter((o) => o.id === q.correct).length, 1, q.id);
        } else if (q.pairs) {
          for (const side of ['left', 'right'])
            assert.equal(new Set(q.pairs.map((p) => p[side])).size, q.pairs.length, q.id);
        } else if (q.items) {
          assert.deepEqual(
            q.items.map((item) => item.id),
            q.correctSequence,
            q.id
          );
        } else assert.equal(typeof q.isTrue, 'boolean', q.id);
      }
    }
  }
  assert.equal(ids.size, 200);
  for (const set of Object.values(prompts)) assert.equal(set.size, 200, subject);
}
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
console.log(
  'Checked 20 attempts for each of ' + bank.length + ' question versions and a teacher import.'
);
