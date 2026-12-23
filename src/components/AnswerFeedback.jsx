import React, { useLayoutEffect, useRef } from 'react';
import { ArrowRight, Check, Clock, Lightbulb, RotateCcw, Star, Zap } from 'lucide-react';
import AvatarPortrait from './AvatarPortrait';
import { learningNote, reviewAnswer } from '../utils/reviewAnswer';
import { MAX_ENERGY } from '../utils/energy';
import './answer-feedback.css';

function Companion({ avatar, correct, timeout }) {
  const Badge = correct ? Check : timeout ? Clock : Lightbulb;
  return (
    <div className="feedback-sky" aria-hidden="true">
      <div className="feedback-rays" />
      <div className="feedback-stars">
        {Array.from({ length: 6 }, (_, i) => (
          <Star key={i} fill="currentColor" strokeWidth={1.5} />
        ))}
      </div>
      <div className="feedback-buddy">
        <AvatarPortrait id={avatar} size="100%" />
        <span>
          <Badge strokeWidth={3} />
        </span>
      </div>
    </div>
  );
}

function AnswerText({ question, answer }) {
  let rows;
  if (question.correctSequence) {
    rows = question.correctSequence.map(
      (id) => question.items.find((item) => item.id === id)?.text || id
    );
  } else if (question.pairs) {
    rows = question.pairs.map(({ left, right }) => (
      <>
        <b>{left}</b> → {right}
      </>
    ));
  } else if (question.correctAnswers) {
    rows = Object.values(question.correctAnswers);
  }
  if (!rows) return <strong>{answer}</strong>;
  return (
    <ol>
      {rows.map((row, index) => (
        <li key={index}>{row}</li>
      ))}
    </ol>
  );
}

export default function AnswerFeedback({
  avatar,
  english,
  question,
  result,
  xp,
  fast,
  energy,
  practice = false,
  onContinue,
  reportButton,
}) {
  const card = useRef(null);
  const correct = result === 'correct';
  const timeout = result === 'timeout';
  const retry = !correct && (practice || energy === 0);
  const answer = correct ? '' : reviewAnswer(question, english);
  const note = learningNote(question, english);
  const interactive = Boolean(onContinue);
  const title = correct
    ? english
      ? 'You got it!'
      : 'അടിപൊളി!'
    : timeout
    ? english
      ? 'Time’s up!'
      : 'സമയം കഴിഞ്ഞു!'
    : english
    ? 'Good try!'
    : 'നല്ല ശ്രമം!';
  const ActionIcon = retry ? RotateCcw : ArrowRight;

  useLayoutEffect(() => {
    if (interactive) card.current.focus({ preventScroll: true });
  }, [interactive]);

  return (
    <div className={'answer-feedback ' + (correct ? 'feedback-win' : 'feedback-learn')}>
      <section
        ref={card}
        className="feedback-card"
        tabIndex={-1}
        role={onContinue ? 'dialog' : 'status'}
        aria-labelledby="feedback-title"
        aria-describedby="feedback-details"
      >
        <Companion avatar={avatar} correct={correct} timeout={timeout} />
        <h2 id="feedback-title">{title}</h2>
        <div id="feedback-details">
          {correct && (
            <div className="feedback-reward">
              {practice ? (
                <>
                  <Zap fill="currentColor" />
                  {english ? 'Energy' : 'ഊർജ്ജം'} {energy}/{MAX_ENERGY}
                </>
              ) : (
                <>
                  <Star fill="currentColor" />+{xp} XP
                </>
              )}
            </div>
          )}
          {correct && fast && (
            <p className="feedback-fast">
              <Zap size={17} fill="currentColor" />
              {english ? 'Includes 5 bonus XP' : '5 ബോണസ് XP ഉൾപ്പെടെ'}
            </p>
          )}
          {!correct && (
            <div className="feedback-note">
              <div>
                <Check size={18} strokeWidth={3} />
                {english ? 'Correct answer' : 'ശരിയുത്തരം'}
              </div>
              <AnswerText question={question} answer={answer} />
              {note &&
                note !== answer &&
                note !== 'Correct answer: ' + answer &&
                note !== 'ശരിയായ ഉത്തരം: ' + answer && <p>{note}</p>}
            </div>
          )}
        </div>
        {onContinue && (
          <button type="button" className="feedback-next" onClick={onContinue}>
            {retry
              ? english
                ? 'Try again'
                : 'വീണ്ടും ശ്രമിക്കാം'
              : english
              ? 'Continue'
              : 'തുടരാം'}
            <ActionIcon size={20} />
          </button>
        )}
        {reportButton}
      </section>
    </div>
  );
}
