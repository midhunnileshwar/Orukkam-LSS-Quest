import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, Check, Flag, Lock, Play, Star } from 'lucide-react';
import { EXTRA } from '../data/questions';
import { useSound } from '../context/SoundContext';
import './quest-journey.css';

export const worlds = {
  maths: ['Maths Factory', 'സംഖ്യാലോകം', '#ffe6a6'],
  malayalam: ['Malayalam Quest', 'തേന്മൊഴി', '#ffe0d6'],
  english: ['English Tent', 'English Tent', '#e6deff'],
  evs: ['EVS Park', 'പൂമ്പാറ്റ', '#d5efdf'],
  gk: ['GK Library', 'ചോദ്യക്കുടുക്ക', '#daebfb'],
  daily: ['Daily Mix', 'ഡെയ്‌ലി മിക്സ്', '#ffe3bf'],
};

export function useQuestTravel(landId, english) {
  const navigate = useNavigate();
  const { playSound, stopSpeech } = useSound();
  const timer = useRef(null);
  const [destination, setDestination] = useState(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  function travel(level) {
    if (timer.current !== null) return;
    stopSpeech();
    playSound('doorOpen');
    setDestination(level);
    timer.current = setTimeout(
      () => {
        timer.current = null;
        setDestination(null);
        navigate('/quiz/' + landId + '/' + level);
      },
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 760
    );
  }
  const transition = destination !== null && (
    <div className="quest-travel" role="status" lang={english ? 'en' : 'ml'}>
      <div style={{ '--world-color': worlds[landId][2] }}>
        <img alt="" src={import.meta.env.BASE_URL + 'worlds/' + landId + '.webp'} />
        <p>{worlds[landId][english ? 0 : 1]}</p>
        <strong>
          {destination === EXTRA
            ? (english ? 'Extra questions' : 'എക്സ്ട്രാ ചോദ്യങ്ങൾ')
            : (english ? 'Entering level ' : 'പ്രവേശിക്കുന്നു · ലെവൽ ') + destination}
        </strong>
        <div className="travel-route" aria-hidden="true">
          <span className="travel-origin" />
          <span className="travel-track">
            <i />
          </span>
          <Star className="travel-star" size={20} fill="currentColor" />
          <Flag className="travel-flag" size={20} />
        </div>
      </div>
    </div>
  );
  return { travel, transition };
}

export function SubjectTrail({ landId, english, levels, onPlay }) {
  const [en, ml, tint] = worlds[landId];
  const done = levels.filter((l) => l.status === 'completed').length;
  const next = levels.find((l) => l.status === 'current');
  return (
    <section className="journey-board" style={{ '--world-color': tint }}>
      <div className="journey-banner">
        <img src={import.meta.env.BASE_URL + 'worlds/' + landId + '.webp'} alt="" />
        <div>
          <h2>{english ? en : ml}</h2>
          <p>
            {done} / {levels.length} {english ? 'levels complete' : 'ലെവലുകൾ പൂർത്തിയായി'}
          </p>
          <button className="journey-primary" onClick={() => onPlay(next?.id || 1)}>
            <Play size={17} />
            {next
              ? (english ? 'Play level ' : 'കളിക്കാം · ലെവൽ ') + next.id
              : english
              ? 'Replay level 1'
              : 'ലെവൽ 1 വീണ്ടും കളിക്കാം'}
          </button>
        </div>
      </div>
      <div className="journey-levels">
        {levels.map(({ id, status }) => {
          const locked = status === 'locked',
            complete = status === 'completed';
          const Icon = locked ? Lock : complete ? Check : Flag;
          return (
            <button
              key={id}
              className={'journey-level ' + status}
              onClick={() => onPlay(id)}
              disabled={locked}
            >
              <Icon size={19} />
              <strong>
                {english ? 'Level ' : 'ലെവൽ '}
                {id}
              </strong>
              <small>
                {locked
                  ? english
                    ? 'Locked'
                    : 'തുറന്നിട്ടില്ല'
                  : complete
                  ? english
                    ? 'Replay'
                    : 'വീണ്ടും കളിക്കാം'
                  : english
                  ? 'Play'
                  : 'കളിക്കാം'}
              </small>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function QuestResult({ landId, level, xp, count, english, next, onNext, onBack, onReview }) {
  const [en, ml, tint] = worlds[landId] || worlds.daily;
  const daily = landId === 'daily';
  const back = daily
    ? english
      ? 'Back to map'
      : 'മാപ്പിലേക്ക്'
    : english
    ? 'Back to levels'
    : 'ലെവലുകളിലേക്ക്';
  return (
    <main className="quest-result print:hidden" style={{ '--world-color': tint }}>
      <div className="result-scene">
        <img
          alt=""
          src={import.meta.env.BASE_URL + 'worlds/' + (daily ? 'daily' : landId) + '.webp'}
        />
        <span className="result-medal">
          <Award size={34} />
        </span>
      </div>
      <div className="result-copy">
        <p className="world-name">{english ? en : ml}</p>
        <h1>
          {level === EXTRA ? (english ? 'Extra questions complete!' : 'എക്സ്ട്രാ ചോദ്യങ്ങൾ പൂർത്തിയായി!') : daily
            ? english
              ? 'Daily mix complete!'
              : 'ഡെയ്‌ലി മിക്സ് പൂർത്തിയായി!'
            : english
            ? `Level ${level} complete!`
            : `ലെവൽ ${level} പൂർത്തിയായി!`}
        </h1>
        <div className="result-stats">
          <span>
            <Check />
            {count} {english ? 'questions mastered' : 'ചോദ്യങ്ങൾ പഠിച്ചു'}
          </span>
          <span>
            <Star />+{xp} XP
          </span>
        </div>
        <button className="journey-primary" onClick={next ? onNext : onBack}>
          {next ? (english ? 'Play level ' : 'അടുത്ത ലെവൽ ') + next : back}
          <ArrowRight size={20} />
        </button>
        <button className="journey-review" onClick={onReview}>
          <BookOpen size={18} />
          {english ? 'Review my answers' : 'ഉത്തരങ്ങൾ വീണ്ടും കാണാം'}
        </button>
        {next && (
          <button className="result-back" onClick={onBack}>
            {back}
          </button>
        )}
      </div>
    </main>
  );
}
