import React from 'react';
import { ArrowLeft, BookOpen, Check, Lock, Play, Flag } from 'lucide-react';
import { firstUnits } from '../data/questions';
import { worlds } from './QuestJourney';
import './unit-trail.css';

export default function UnitTrail({ land, levels, english, onBack, onPlay, children }) {
  const unit = firstUnits[land];
  const [en, ml, tint] = worlds[land];
  const heading = (level) => (english ? unit[level].titleEn : unit[level].title).split(' · ');
  const finished = levels.filter((level) => level.status === 'completed').length;
  const next = levels.find((level) => level.status === 'current');
  const groups = Array.from({ length: 5 }, (_, i) => levels.slice(i * 4, i * 4 + 4));
  return (
    <main className="english-camp unit-trail" lang={english ? 'en' : 'ml'}>
      <nav>
        <button onClick={onBack}>
          <ArrowLeft size={19} />
          {english ? 'Subjects' : 'വിഷയങ്ങൾ'}
        </button>
        <strong>
          <Flag size={18} />
          {finished} / {levels.length}
        </strong>
      </nav>
      <header className="camp-cover" style={{ background: tint }}>
        <div>
          <p>
            {english ? en : ml} · {english ? 'Unit 1' : 'യൂണിറ്റ് 1'}
          </p>
          <h1>{heading(1)[0]}</h1>
          <p>
            {english ? '20 levels · 10 questions each' : '20 ലെവലുകൾ · ഓരോന്നിലും 10 ചോദ്യങ്ങൾ'}
          </p>
          <button className="camp-play" onClick={() => onPlay(next?.id || 1)}>
            <Play size={17} fill="currentColor" />
            {next
              ? (english ? 'Play level ' : 'കളിക്കാം · ലെവൽ ') + next.id
              : english
              ? 'Play again'
              : 'വീണ്ടും കളിക്കാം'}
          </button>
        </div>
        <img alt="" src={import.meta.env.BASE_URL + 'worlds/' + land + '.webp'} />
      </header>
      <div className="unit-groups">
        {groups.map((group, index) => (
          <section
            key={index}
            style={{ '--band': ['#dcf4e6', '#d9eefd', '#ffecc4', '#fce1ed', '#ebe1fd'][index] }}
          >
            <h2>
              <BookOpen size={18} /> {english ? 'Levels' : 'ലെവലുകൾ'} {group[0].id}–{group[3].id}
            </h2>
            {group.map(({ id, status }) => {
              const Icon = status === 'completed' ? Check : status === 'current' ? Play : Lock;
              return (
                <button
                  key={id}
                  className={status}
                  disabled={status === 'locked'}
                  onClick={() => onPlay(id)}
                >
                  <b>{id}</b>
                  <span>{heading(id)[2]}</span>
                  <Icon size={17} />
                </button>
              );
            })}
          </section>
        ))}
      </div>
      <details className="unit-extras">
        <summary>
          {english ? 'Extra practice · previous levels' : 'കൂടുതൽ പരിശീലനം · പഴയ ലെവലുകൾ'}
        </summary>
        {children}
      </details>
    </main>
  );
}
