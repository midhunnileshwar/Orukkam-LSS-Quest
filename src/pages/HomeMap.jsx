import { getLevelCount } from '../data/questions';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, ArrowUpRight, LogOut, Volume2, VolumeX } from 'lucide-react';

import { useGame } from '../context/GameContext';
import { useSound } from '../context/SoundContext';
import PortalBrand from '../components/PortalBrand';
import { getAvatarEmoji } from '../data/avatars';

export default function HomeMap() {
  const navigate = useNavigate();
  const { xp, progress, avatar, name, medium } = useGame();
  const { isMuted, setIsMuted, playSound } = useSound();
  const isEnglish = medium === 'english';

  // Calculate Progress for each Land
  const getLandProgress = (landId) => {
    const landLevels = progress?.[landId] || {};
    const totalLevels = getLevelCount(landId);
    const completed = Object.values(landLevels).filter((s) => s === 'completed').length;
    return Math.min(100, (completed / totalLevels) * 100);
  };

  const lands = [
    {
      id: 'maths',
      name: isEnglish ? 'Maths Factory' : 'സംഖ്യാലോകം',
      status: getLandProgress('maths'),
    },
    {
      id: 'malayalam',
      name: isEnglish ? 'Malayalam Quest' : 'തേന്മൊഴി',
      status: getLandProgress('malayalam'),
    },
    {
      id: 'english',
      name: 'English Tent',
      status: getLandProgress('english'),
    },
    {
      id: 'evs',
      name: isEnglish ? 'EVS Park' : 'പൂമ്പാറ്റ',
      status: getLandProgress('evs'),
    },
    {
      id: 'gk',
      name: isEnglish ? 'GK Library' : 'ചോദ്യ കുടുക്ക',
      status: getLandProgress('gk'),
    },
  ];

  return (
    <main className="portal-map">
      <header className="portal-bar">
        <PortalBrand />
        <div className="map-tools">
          <button
            onClick={() => navigate('/profile')}
            aria-label={isEnglish ? 'My profile' : 'എന്റെ പ്രൊഫൈൽ'}
          >
            {getAvatarEmoji(avatar)} <span>{name}</span>
          </button>
          <button
            aria-label={isEnglish ? 'Toggle sound' : 'ശബ്ദം ക്രമീകരിക്കാം'}
            aria-pressed={!isMuted}
            onClick={() => {
              setIsMuted(!isMuted);
              playSound('click');
            }}
          >
            {isMuted ? <VolumeX /> : <Volume2 />}
          </button>
          <button aria-label={isEnglish ? 'Home' : 'ഹോം'} onClick={() => navigate('/')}>
            <LogOut />
          </button>
        </div>
      </header>
      <section className="map-intro">
        <div>
          <p className="section-label">CM Kids Quest</p>
          <h1>{isEnglish ? 'Your learning world' : 'എന്റെ പഠനലോകം'}</h1>
        </div>
        <span className="xp-token">
          <Award />
          {xp} XP
        </span>
      </section>
      <section className="land-grid">
        {lands.map((land) => (
          <button
            key={land.id}
            className={'land-card land-' + land.id}
            onClick={() => {
              playSound('pop');
              navigate('/land/' + land.id);
            }}
          >
            <img
              className="world-art"
              src={import.meta.env.BASE_URL + `worlds/${land.id}.webp`}
              alt=""
            />
            <strong>{land.name}</strong>
            <span className="land-progress">
              <progress value={land.status} max="100" />
              {Math.round(land.status)}%
            </span>
          </button>
        ))}
      </section>
      <button
        className="daily-card"
        onClick={() => {
          playSound('click');
          navigate('/quiz/daily/mix');
        }}
      >
        <img src={import.meta.env.BASE_URL + 'worlds/daily.webp'} alt="" />
        <strong>{isEnglish ? 'Daily Mix' : 'ഡെയ്‌ലി മിക്സ്'}</strong>
        <ArrowUpRight />
      </button>
    </main>
  );
}
