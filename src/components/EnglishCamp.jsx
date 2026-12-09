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
import { QUESTIONS_DATA } from '../data/questions';
import './english-camp.css';

const unitTitles = [
  'Beyond Fear',
  'Voices in Unison',
  'Pages of Wonder',
  'Delightful Bites',
  'The Melody of Rain',
];
// Append new quests after 22 and set their unit number in QUESTIONS_DATA.english.
const unitOf = (id) => QUESTIONS_DATA.english[id]?.unit || 1;

const camps = [
  [Music, 'Word Meadow', '#dbf1d7'],
  [Feather, 'Rhyme River', '#d4f2fa'],
  [Compass, 'Story Trail', '#ffebcd'],
  [Pencil, 'Sentence Studio', '#f8deed'],
  [Tent, 'Story Summit', '#e9def8'],
  [Trophy, 'Bonus Camp', '#ffebaf'],
];

export default function EnglishCamp({ levels, onBack, onPlay }) {
  const finished = levels.filter((level) => level.status === 'completed').length;
  const next = levels.find((level) => level.status === 'current');
  const stops = camps.map(([Icon, title, color], i) => ({
    Icon,
    title,
    color,
    quests: levels.filter((level) => unitOf(level.id) === 1).slice(i * 4, i * 4 + 4),
  }));
  const upcoming = [];
  unitTitles.slice(1).forEach((title, i) => {
    const unit = i + 2;
    const quests = levels.filter((level) => unitOf(level.id) === unit);
    if (quests.length)
      stops.push({ Icon: Tent, title: `Unit ${unit} · ${title}`, color: '#dbf1d7', quests });
    else upcoming.push(`Unit ${unit} · ${title}`);
  });
  return (
    <main className="english-camp" lang="en">
      <nav>
        <button onClick={onBack}>
          <ArrowLeft size={19} />
          Subjects
        </button>
        <strong>
          <Flag size={18} /> {finished} / {levels.length}
        </strong>
      </nav>
      <header className="camp-cover">
        <div>
          <p>
            Unit {unitOf(next?.id || 1)} · {unitTitles[unitOf(next?.id || 1) - 1]}
          </p>
          <h1>English Tent</h1>
          <p>Finish a quest to open the next stop on your trail.</p>
          <button className="camp-play" onClick={() => onPlay(next?.id || 1)}>
            <Play size={18} fill="currentColor" />
            {next ? `Play quest ${next.id}` : 'Replay quest 1'}
          </button>
        </div>
        <img alt="" src={import.meta.env.BASE_URL + 'worlds/english.webp'} />
      </header>
      <section className="camp-stops" aria-label="Quest trail">
        {stops.map(({ Icon, title, color, quests }) => (
          <section key={title} className="camp-stop" style={{ '--camp-tint': color }}>
            <header>
              <i>
                <Icon size={25} />
              </i>
              <h2>{title}</h2>
            </header>
            <div className="camp-nodes">
              {quests.map(({ id, status }) => {
                const locked = status === 'locked',
                  done = status === 'completed';
                const Mark = locked ? Lock : done ? Star : Play;
                const label = locked ? 'Locked' : done ? 'Replay' : 'Play';
                return (
                  <button
                    key={id}
                    className={'camp-node ' + status}
                    disabled={locked}
                    onClick={() => onPlay(id)}
                    aria-label={`Quest ${id} · ${label}`}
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
      {upcoming.length > 0 && (
        <section className="camp-upcoming">
          <h2>Upcoming textbook units</h2>
          <ul>
            {upcoming.map((title) => (
              <li key={title}>{title}</li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
