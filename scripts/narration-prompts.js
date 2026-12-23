// Generate only the published English questions. Teacher-authored content stays on the device.
import { QUESTIONS_DATA, extraPractice } from '../src/data/questions';
import { questionNarration } from '../src/utils/narration';

const prompts = new Set();
for (const levels of [...Object.values(QUESTIONS_DATA), ...Object.values(extraPractice)]) {
  for (const { questions } of Object.values(levels)) {
    for (const question of questions) {
      const text = questionNarration(question.englishVersion || { ...question, text: question.textEn || question.text });
      if (text && !/[\u0D00-\u0D7F]/.test(text)) prompts.add(text);
    }
  }
}
process.stdout.write(JSON.stringify([...prompts]));
