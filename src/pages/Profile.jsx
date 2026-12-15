import React, { useRef, useState } from 'react';
import { Check, RotateCcw, Star, Trophy } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { useSound } from '../context/SoundContext';
import { AVATAR_LIST, getAvatar, getAvatarName } from '../data/avatars';
import ParentPinForm from '../components/ParentPinForm';
import AvatarPortrait from '../components/AvatarPortrait';
import './profile.css';

export default function Profile() {
  const { xp, avatar, saveProfile, resetProfile, name, medium } = useGame();
  const { playSound, speakMalayalam, speakUKEnglish } = useSound();
  const [confirming, setConfirming] = useState(false);
  const resetButton = useRef(null);
  const english = medium === 'english';
  const companion = getAvatar(avatar);
  const rank =
    xp >= 500
      ? ['Star Champion', 'താരം']
      : xp >= 250
      ? ['Smart Learner', 'മിടുക്കൻ']
      : xp >= 100
      ? ['Explorer', 'പര്യവേക്ഷകൻ']
      : ['Beginner', 'തുടക്കക്കാരൻ'];

  function selectMedium(value) {
    playSound('pop');
    saveProfile({ medium: value });
    if (value === 'english') speakUKEnglish('English medium selected.');
    else speakMalayalam('മലയാളം മീഡിയം തിരഞ്ഞെടുത്തു.');
  }

  function cancelReset() {
    setConfirming(false);
    requestAnimationFrame(() => resetButton.current?.focus());
  }

  return (
    <main className="profile-page" lang={english ? 'en' : 'ml'}>
      <div className="profile-wrap">
        <h1>{english ? 'My profile' : 'എന്റെ പ്രൊഫൈൽ'}</h1>
        <header className="companion-card">
          <AvatarPortrait id={companion.id} size={96} />
          <div>
            <h2>{name || getAvatarName(avatar, english)}</h2>
            <div className="companion-stats">
              <span>
                <Star size={16} /> {xp} XP
              </span>
              <span>
                <Trophy size={16} /> {rank[english ? 0 : 1]}
              </span>
            </div>
          </div>
        </header>
        <section className="profile-panel" aria-labelledby="companions-title">
          <h2 id="companions-title">
            {english ? 'Choose your companion' : 'കൂട്ടുകാരനെ തിരഞ്ഞെടുക്കാം'}
          </h2>
          <div className="companion-grid">
            {AVATAR_LIST.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={companion.id === item.id}
                onClick={() => {
                  playSound('pop');
                  saveProfile({ avatar: item.id });
                }}
              >
                <AvatarPortrait id={item.id} size="100%" />
                <strong>{getAvatarName(item.id, english)}</strong>
                {companion.id === item.id && (
                  <span className="companion-tick">
                    <Check size={16} />
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>
        <section className="profile-panel" aria-labelledby="medium-title">
          <h2 id="medium-title">{english ? 'Learning medium' : 'പഠനമാധ്യമം'}</h2>
          <div className="medium-options">
            {[
              ['english', 'English', 'en'],
              ['malayalam', 'മലയാളം', 'ml'],
            ].map(([id, label, lang]) => (
              <button
                type="button"
                key={id}
                lang={lang}
                aria-pressed={medium === id}
                onClick={() => selectMedium(id)}
              >
                {label}
                {medium === id && <Check size={17} />}
              </button>
            ))}
          </div>
        </section>
        <section className="profile-panel">
          <h2>{english ? 'Play breaks' : 'കളിക്കിടയിലെ ഇടവേള'}</h2>
          <p>{english ? 'After 20 minutes of play, take a 5-minute break. A parent can use the PIN to add 5, 10 or 15 minutes.' :
            '20 മിനിറ്റ് കളിച്ചാൽ 5 മിനിറ്റ് ഇടവേള ലഭിക്കും. രക്ഷിതാവിന് PIN നൽകി 5, 10, അല്ലെങ്കിൽ 15 മിനിറ്റ് കൂടി അനുവദിക്കാം.'}</p>
        </section>
        <section className="profile-reset">
          <h2>{english ? 'Reset this profile' : 'പ്രൊഫൈൽ ആദ്യം മുതൽ തുടങ്ങാം'}</h2>
          <p>
            {english
              ? 'This clears your learner profile, levels, XP and preferences in this browser. You’ll register again after the reset.'
              : 'ഈ ബ്രൗസറിൽ സൂക്ഷിച്ചിരിക്കുന്ന പ്രൊഫൈൽ, പൂർത്തിയാക്കിയ ലെവലുകൾ, XP, ക്രമീകരണങ്ങൾ എന്നിവ മായും. റീസെറ്റിന് ശേഷം വീണ്ടും രജിസ്റ്റർ ചെയ്യണം.'}
          </p>
          {confirming ? (
            <div role="group" aria-labelledby="reset-question">
              <strong id="reset-question">
                {english
                  ? 'Erase your progress and start again?'
                  : 'പഠനപുരോഗതി മായ്ച്ച് വീണ്ടും തുടങ്ങണോ?'}
              </strong>
              <ParentPinForm english={english} submit={resetProfile} cancel={cancelReset}
                label={english ? 'Erase and restart' : 'മായ്ച്ച് വീണ്ടും തുടങ്ങാം'} />

            </div>
          ) : (
            <button type="button" ref={resetButton} onClick={() => setConfirming(true)}>
              <RotateCcw size={16} />
              {english ? 'Hard reset' : 'ഹാർഡ് റീസെറ്റ്'}
            </button>
          )}
        </section>
      </div>
    </main>
  );
}
