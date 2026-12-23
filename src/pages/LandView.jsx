import { firstUnits, getLevelCount, unitProgressKey, levelTarget } from '../data/questions';
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SubjectTrail, useQuestTravel, worlds } from '../components/QuestJourney';
import UnitTrail from '../components/UnitTrail';
import EnglishCamp from '../components/EnglishCamp';
import { useGame } from '../context/GameContext';
import AvatarPortrait from '../components/AvatarPortrait';

export default function LandView() {
  const { landId } = useParams();
  const navigate = useNavigate();
  const { getLevelStatus, avatar, name, medium } = useGame();

  const isEnglish = medium === 'english';
  const { travel, transition } = useQuestTravel(landId, landId === 'english' || isEnglish);

  const levels = Array.from({ length: getLevelCount(landId) }, (_, i) => {
    const levelId = i + 1;
    return { id: levelId, status: getLevelStatus(unitProgressKey(landId), levelId) };
  });

  if (firstUnits[landId]) {
    const extra = Array.from({ length: getLevelCount(landId, true) }, (_, i) => ({ id: i + 1, status: getLevelStatus(landId, i + 1) }));
    return <>
      <UnitTrail land={landId} levels={levels} english={isEnglish} onBack={() => navigate('/map')} onPlay={travel}>
        <SubjectTrail levels={extra} landId={landId} english={isEnglish} onPlay={id => travel(levelTarget(landId, id))} />
      </UnitTrail>
      {transition}
    </>;
  }

  if (!worlds[landId]) {
    return (
      <div className="text-center mt-20 font-bold text-slate-600">
        {isEnglish ? 'Land Not Found' : 'മേഖല കണ്ടെത്തിയില്ല'}
      </div>
    );
  }

  if (landId === 'english') {
    return (
      <>
        <EnglishCamp levels={levels} onBack={() => navigate('/map')} onPlay={travel} />
        {transition}
      </>
    );
  }

  return (
    <div
      className={`subject-trail min-h-screen bg-slate-50 flex flex-col relative overflow-hidden select-none`}
    >
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/90 glass-panel m-4 px-4 py-3 shadow-cartoon flex items-center justify-between rounded-full border-4 border-white">
        <div className="flex items-center">
          <button
            onClick={() => navigate('/map')}
            className="p-2 bg-slate-100 rounded-full mr-4 hover:bg-slate-200 transition"
            title={isEnglish ? 'Back to Map' : 'മാപ്പിലേക്ക്'}
          >
            <ArrowLeft size={28} className="text-slate-700" />
          </button>
          <h1
            className={`font-black text-indigo-900 ${landId === 'maths' ? 'text-xl' : 'text-2xl'}`}
          >
            {isEnglish ? 'Learning trail' : 'പഠനപാത'}
          </h1>
        </div>

        {/* Avatar indicator in header */}
        <div className="flex items-center space-x-2 bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
          <AvatarPortrait id={avatar} size={32} />
          <span className="font-bold text-xs text-slate-700 max-w-[80px] truncate">
            {name || (isEnglish ? 'Learner' : 'കുട്ടി')}
          </span>
        </div>
      </div>

      <SubjectTrail levels={levels} landId={landId} english={isEnglish} onPlay={travel} />
      {transition}
    </div>
  );
}
