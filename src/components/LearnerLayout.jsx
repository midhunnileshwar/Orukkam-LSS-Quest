import React, { useLayoutEffect, useRef } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Home, Compass, User } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { useSound } from '../context/SoundContext';
import PlayBreak from './PlayBreak';
import ReleaseNotice from './ReleaseNotice';
import './learner-layout.css';

const stops = [
  ['/', Home, 'Home', 'ഹോം'],
  ['/map', Compass, 'Subjects', 'വിഷയങ്ങൾ'],
  ['/profile', User, 'Profile', 'പ്രൊഫൈൽ'],
];

export default function LearnerLayout() {
  const location = useLocation();
  const { medium } = useGame();
  const { stopSpeech } = useSound();
  const scrollArea = useRef(null);
  const english = medium === 'english' || /^\/(land|quiz)\/english(?:\/|$)/.test(location.pathname);
  useLayoutEffect(() => {
    scrollArea.current.scrollTop = 0;
  }, [location.key]);

  return (
    <div className="learner-shell">
      <div className="learner-window">
        <div className="learner-scroll" ref={scrollArea}>
          <ReleaseNotice />
          <PlayBreak home={location.pathname === '/'} english={english}><Outlet key={location.key} /></PlayBreak>
        </div>
      </div>
      <nav
        className="learner-dock"
        aria-label={english ? 'Game navigation' : 'ഗെയിം മെനു'}
        lang={english ? 'en' : 'ml'}
      >
        {stops.map(([path, Icon, en, ml]) => (
          <Link
            key={path}
            to={path}
            replace={location.pathname === path}
            onClick={stopSpeech}
            aria-current={location.pathname === path ? 'page' : undefined}
          >
            <Icon size={21} aria-hidden="true" />
            <span>{english ? en : ml}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
