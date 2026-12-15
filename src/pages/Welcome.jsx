import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { useSound } from '../context/SoundContext';
import { ArrowRight, BookOpen, Layers, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';
import PortalBrand from '../components/PortalBrand';
import TeacherAuth from '../components/TeacherAuth';

export default function Welcome() {
  const navigate = useNavigate();
  const { medium, profileReady } = useGame();
  const { playSound, speakUKEnglish, speakMalayalam } = useSound();

  const isEnglish = medium === 'english';

  const [showTeacherAuth, setShowTeacherAuth] = useState(false);

  // Secret Teacher Mode Trigger (Long Press on Logo / Title)
  const [logoPressTimer, setLogoPressTimer] = useState(null);
  const handleLogoPressStart = () => {
    const timer = setTimeout(() => {
      playSound('pop');
      setShowTeacherAuth(true);
    }, 2500);
    setLogoPressTimer(timer);
  };
  const handleLogoPressEnd = () => {
    if (logoPressTimer) clearTimeout(logoPressTimer);
  };

  const handleTeacherSuccess = () => {
    setShowTeacherAuth(false);
    navigate('/teacher-dashboard');
  };

  const handleStart = () => {
    // Request fullscreen inside the tap so the browser still has user activation.
    const page = document.documentElement;
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      try {
        const enter = page.requestFullscreen || page.webkitRequestFullscreen;
        enter?.call(page)?.catch(() => {});
      } catch {
        // Embedded browsers can still open the subject map.
      }
    }
    playSound('pop');

    confetti({
      particleCount: 120,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#FFD700', '#FF69B4', '#00BFFF', '#4ade80'],
    });

    if (isEnglish) {
      speakUKEnglish('Welcome to Orukkam LSS Quest!');
    } else {
      speakMalayalam('ഒരുക്കം ക്വസ്റ്റിലേക്ക് സ്വാഗതം!');
    }

    navigate(profileReady ? '/map' : '/setup');
  };

  return (
    <React.Fragment>
      <main className="portal-welcome">
        <header className="portal-bar">
          <div
            onPointerDown={handleLogoPressStart}
            onPointerUp={handleLogoPressEnd}
            onPointerCancel={handleLogoPressEnd}
            onPointerLeave={handleLogoPressEnd}
          >
            <PortalBrand />
          </div>
        </header>
        <section className="welcome-hero">
          <div className="hero-copy">
            <h1>
              {isEnglish ? 'Learn through' : 'കളിച്ചുകൊണ്ട്'}{' '}
              <em>{isEnglish ? 'discovery.' : 'പഠിക്കാം.'}</em>
            </h1>
            <p>
              {isEnglish
                ? 'Explore five subjects, solve playful challenges and practise for LSS at your own pace.'
                : 'അഞ്ച് വിഷയങ്ങളിലൂടെ ഒരു പഠനയാത്ര. കളികളും ചോദ്യങ്ങളും വഴി സ്വന്തം വേഗത്തിൽ LSS പരീക്ഷയ്ക്ക് ഒരുങ്ങാം.'}
            </p>
            <button className="quest-primary" onClick={handleStart}>
              {isEnglish ? 'Start exploring' : 'കളി തുടങ്ങാം'} <ArrowRight size={22} />
            </button>
          </div>
          <img
            className="hero-meadow"
            src={import.meta.env.BASE_URL + 'quest-meadow.webp'}
            alt=""
          />
        </section>
        <section className="world-preview">
          <h2>{isEnglish ? 'Explore by subject' : 'വിഷയലോകങ്ങൾ'}</h2>
          <div className="preview-grid">
            {[
              ['maths', 'Mathematics', 'ഗണിതം'],
              ['malayalam', 'Malayalam', 'മലയാളം'],
              ['english', 'English', 'ഇംഗ്ലീഷ്'],
              ['evs', 'Environmental Studies', 'പരിസരപഠനം'],
              ['gk', 'General Knowledge', 'പൊതുവിജ്ഞാനം'],
            ].map(([id, en, ml]) => (
              <figure key={id}>
                <img src={import.meta.env.BASE_URL + `worlds/${id}.webp`} alt="" />
                <figcaption>{isEnglish ? en : ml}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="welcome-features">
          {[
            [
              BookOpen,
              isEnglish ? 'Five subject worlds' : 'അഞ്ച് വിഷയലോകങ്ങൾ',
              isEnglish ? 'Maths, languages, EVS and GK' : 'ഗണിതം, ഭാഷകൾ, പരിസരപഠനം, പൊതുവിജ്ഞാനം',
            ],
            [
              Layers,
              isEnglish ? 'Daily Mix' : 'ഡെയ്‌ലി മിക്സ്',
              isEnglish ? 'Practise across subjects' : 'വിവിധ വിഷയങ്ങൾ ഒന്നിച്ച് പരിശീലിക്കാം',
            ],
            [
              Trophy,
              isEnglish ? 'Your progress' : 'പഠന പുരോഗതി',
              isEnglish ? 'Collect XP as you play' : 'കളിക്കുമ്പോൾ XP നേടാം',
            ],
          ].map(([Icon, title, detail]) => (
            <div key={title}>
              <i>
                <Icon size={25} />
              </i>
              <span>
                <strong>{title}</strong>
                <small>{detail}</small>
              </span>
            </div>
          ))}
        </section>
        <TeacherAuth
          isOpen={showTeacherAuth}
          onClose={() => setShowTeacherAuth(false)}
          onSuccess={handleTeacherSuccess}
        />
      </main>
    </React.Fragment>
  );
}
