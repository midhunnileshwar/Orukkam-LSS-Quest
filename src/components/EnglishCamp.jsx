import React from 'react';
import {
  ArrowLeft,
  Play,
  Flag,
  Lock,
  Star,
  Music,
  Feather,
  Compass,
  Pencil,
  Tent,
  Trophy,
} from 'lucide-react';
import './english-camp.css';

const camps = [
  [Music, 'Word Meadow', 'വാക്കുകളുടെ പുൽമേട്', '#dbf1d7'],
  [Feather, 'Rhyme River', 'പ്രാസപ്പുഴ', '#d4f2fa'],
  [Compass, 'Story Trail', 'കഥാവഴി', '#ffebcd'],
  [Pencil, 'Sentence Studio', 'വാക്യപ്പുര', '#f8deed'],
  [Tent, 'Story Summit', 'കഥാമല', '#e9def8'],
  [Trophy, 'Bonus Camp', 'ബോണസ് ക്യാമ്പ്', '#ffebaf'],
];

export default function EnglishCamp({ levels, english, onBack, onPlay }) {
  const finished = levels.filter((level) => level.status === 'completed').length;
  const next = levels.find((level) => level.status === 'current');
  const quest = english ? 'Quest' : 'ക്വസ്റ്റ്';
  return (
    <main className="english-camp">
      <nav>
        <button onClick={onBack}>
          <ArrowLeft size={19} />
          {english ? 'Subjects' : 'വിഷയങ്ങൾ'}
        </button>
        <strong>
          <Flag size={18} /> {finished} / {levels.length}
        </strong>
      </nav>
      <header className="camp-cover">
        <div>
          <p>Beyond Fear</p>
          <h1>English Tent</h1>
          <p>
            {english
              ? 'Finish a quest to open the next stop on your trail.'
              : 'ഒരു ക്വസ്റ്റ് പൂർത്തിയാക്കൂ. അടുത്ത ക്യാമ്പിലേക്ക് യാത്ര തുടരാം!'}
          </p>
          <button className="camp-play" onClick={() => onPlay(next?.id || 1)}>
            <Play size={18} fill="currentColor" />
            {next
              ? (english ? 'Play quest ' : 'കളിക്കാം · ക്വസ്റ്റ് ') + next.id
              : english
              ? 'Replay quest 1'
              : 'ക്വസ്റ്റ് 1 വീണ്ടും കളിക്കാം'}
          </button>
        </div>
        <img alt="" src={import.meta.env.BASE_URL + 'worlds/english.webp'} />
      </header>
      <section className="camp-stops" aria-label={english ? 'Quest trail' : 'ക്വസ്റ്റ് പാത'}>
        {camps.map(([Icon, en, ml, color], i) => (
          <section key={en} className="camp-stop" style={{ '--camp-tint': color }}>
            <header>
              <i>
                <Icon size={25} />
              </i>
              <h2>{english ? en : ml}</h2>
            </header>
            <div className="camp-nodes">
              {levels.slice(i * 4, i * 4 + 4).map(({ id, status }) => {
                const locked = status === 'locked',
                  done = status === 'completed';
                const Mark = locked ? Lock : done ? Star : Play;
                const label = locked
                  ? english
                    ? 'Locked'
                    : 'തുറന്നിട്ടില്ല'
                  : done
                  ? english
                    ? 'Replay'
                    : 'വീണ്ടും കളിക്കാം'
                  : english
                  ? 'Play'
                  : 'കളിക്കാം';
                return (
                  <button
                    key={id}
                    className={'camp-node ' + status}
                    disabled={locked}
                    onClick={() => onPlay(id)}
                    aria-label={quest + ' ' + id + ' · ' + label}
                  >
                    <span>
                      <Mark size={14} />
                      {id}
                    </span>
                    <small>{label}</small>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </section>
    </main>
  );
}
