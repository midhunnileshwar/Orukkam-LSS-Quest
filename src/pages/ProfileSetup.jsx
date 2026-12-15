import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ShieldCheck,
  Smile,
  Volume2,
  Users,
} from 'lucide-react';
import AvatarPortrait from '../components/AvatarPortrait';
import ParentPinForm from '../components/ParentPinForm';
import PortalBrand from '../components/PortalBrand';
import { useGame } from '../context/GameContext';
import { useSound } from '../context/SoundContext';
import { AVATAR_LIST, getAvatar, getAvatarName } from '../data/avatars';
import { hasParentPin, registerPin } from '../utils/familyControls';
import { validateName } from '../utils/security';
import './profile-setup.css';

const stages = [
  [BookOpen, 'Learning medium', 'പഠനമാധ്യമം'],
  [ShieldCheck, 'Parent or guardian', 'രക്ഷിതാവിന്റെ അനുമതി'],
  [Smile, 'Your nickname', 'നിന്റെ വിളിപ്പേര്'],
  [Users, 'Choose a companion', 'കൂട്ടുകാരനെ തിരഞ്ഞെടുക്കാം'],
];

export default function ProfileSetup() {
  const { saveProfile, name, parentName, parentConsent, medium, avatar } = useGame();
  const { playSound, speakUKEnglish, speakMalayalam, stopSpeech } = useSound();
  const [step, setStep] = useState(0);
  const [selectedMedium, setSelectedMedium] = useState(medium);
  const [guardian, setGuardian] = useState(parentName);
  const [consent, setConsent] = useState(parentConsent);
  const [nickname, setNickname] = useState(name);
  const [companion, setCompanion] = useState(getAvatar(avatar).id);
  const [pinReady, setPinReady] = useState(hasParentPin);
  const [error, setError] = useState('');
  const title = useRef(null);
  const english = selectedMedium === 'english';
  const [Icon, en, ml] = stages[step];
  const text = (a, b) => (english ? a : b);

  useEffect(() => {
    title.current.focus();
    return stopSpeech;
  }, [step, stopSpeech]);

  function move(next) {
    setError('');
    playSound('pop');
    setStep(next);
  }

  function nameIsValid(value) {
    if (validateName(value).isValid) return true;
    setError(text('Enter a name using letters.', 'അക്ഷരങ്ങൾ ഉപയോഗിച്ച് പേര് നൽകൂ.'));
    return false;
  }

  function checkGuardian() {
    if (!nameIsValid(guardian)) return false;
    if (consent) return true;
    setError(
      text('Please confirm your consent to continue.', 'തുടരാൻ രക്ഷിതാവിന്റെ സമ്മതം രേഖപ്പെടുത്തൂ.')
    );
    return false;
  }

  function next(event) {
    event.preventDefault();
    if (step === 1 && !checkGuardian()) return;
    if (step === 2 && !nameIsValid(nickname)) return;
    if (step < stages.length - 1) {
      move(step + 1);
      return;
    }
    saveProfile({
      name: nickname,
      parentName: guardian,
      parentConsent: true,
      medium: selectedMedium,
      avatar: companion,
    });
    playSound('correct');
  }

  async function savePin(pin, again) {
    const result = await registerPin(pin, again);
    if (result === 'ok' || (result === 'exists' && hasParentPin())) {
      setPinReady(true);
      move(2);
      return 'ok';
    }
    return result;
  }

  const guardianFields = (
    <>
      <p className="setup-privacy">
        {text(
          'Your names and game progress are saved in this browser.',
          'പേരുകളും പഠനപുരോഗതിയും ഈ ബ്രൗസറിലാണ് സൂക്ഷിക്കുന്നത്.'
        )}
      </p>
      <label className="setup-field">
        {text('Parent or guardian name', 'രക്ഷിതാവിന്റെ പേര്')}
        <input
          type="text"
          value={guardian}
          maxLength={40}
          onChange={(e) => {
            setGuardian(e.target.value);
            setError('');
          }}
        />
      </label>
      <label className="setup-consent">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            setError('');
          }}
        />
        <span>
          {text(
            'I give permission for my child to use Orukkam for learning.',
            'പഠനത്തിനായി എന്റെ കുട്ടി ഒരുക്കം ഉപയോഗിക്കാൻ ഞാൻ സമ്മതിക്കുന്നു.'
          )}
        </span>
      </label>
    </>
  );
  const errorMessage = error && (
    <p className="setup-error" role="alert">
      {error}
    </p>
  );

  return (
    <main className="registration" lang={text('en', 'ml')}>
      <div className="registration-card">
        <aside className="registration-art">
          <PortalBrand />
          <img src={import.meta.env.BASE_URL + 'quest-meadow.webp'} alt="" />
        </aside>
        <section className="registration-content" aria-labelledby="setup-title">
          <ol
            className="registration-progress"
            aria-label={text('Registration progress', 'രജിസ്ട്രേഷൻ ഘട്ടങ്ങൾ')}
          >
            {stages.map(([StageIcon, stageEn, stageMl], index) => (
              <li
                key={stageEn}
                aria-current={step === index ? 'step' : undefined}
                data-complete={index < step}
              >
                {index < step ? <Check size={18} /> : <StageIcon size={18} />}
                <span className="sr-only">{text(stageEn, stageMl)}</span>
              </li>
            ))}
          </ol>
          <div className="registration-heading">
            <Icon size={24} aria-hidden="true" />
            <h1 id="setup-title" tabIndex={-1} ref={title}>
              {text(en, ml)}
            </h1>
          </div>
          {step === 1 && !pinReady ? (
            <ParentPinForm
              setup
              english={english}
              submit={savePin}
              validate={checkGuardian}
              label={text('Save PIN and continue', 'PIN സൂക്ഷിച്ച് തുടരാം')}
              beforeFields={
                <>
                  {guardianFields}
                  <p className="setup-pin-note">
                    {text(
                      'Choose four digits and remember them. You will use this PIN to extend play time or reset the profile.',
                      'നാല് അക്കങ്ങൾ തിരഞ്ഞെടുത്ത് ഓർത്തുവയ്ക്കൂ. കളിസമയം കൂട്ടാനും പ്രൊഫൈൽ റീസെറ്റ് ചെയ്യാനും ഈ PIN വേണം.'
                    )}
                  </p>
                </>
              }
            >
              {errorMessage}
            </ParentPinForm>
          ) : (
            <form className="setup-form" onSubmit={next}>
              {step === 0 && (
                <div className="setup-medium">
                  {[
                    ['malayalam', 'മലയാളം മീഡിയം', 'ml'],
                    ['english', 'English Medium', 'en'],
                  ].map(([value, label, lang]) => (
                    <button
                      type="button"
                      key={value}
                      lang={lang}
                      aria-pressed={value === selectedMedium}
                      onClick={() => {
                        setSelectedMedium(value);
                        playSound('pop');
                      }}
                    >
                      <span>{label}</span>
                      {value === selectedMedium && <Check size={20} />}
                    </button>
                  ))}
                </div>
              )}
              {step === 1 && guardianFields}
              {step === 2 && (
                <>
                  <label className="setup-field">
                    {text('What should we call you?', 'നിന്നെ എന്ത് വിളിക്കണം?')}
                    <input
                      type="text"
                      value={nickname}
                      maxLength={40}
                      onChange={(e) => {
                        setNickname(e.target.value);
                        setError('');
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    className="setup-listen"
                    onClick={() =>
                      english
                        ? speakUKEnglish('What should we call you?')
                        : speakMalayalam('നിന്നെ എന്ത് വിളിക്കണം?')
                    }
                  >
                    <Volume2 size={17} /> {text('Listen', 'കേൾക്കാം')}
                  </button>
                </>
              )}
              {step === 3 && (
                <div className="setup-companions">
                  {AVATAR_LIST.map(({ id }) => (
                    <button
                      type="button"
                      key={id}
                      aria-pressed={id === companion}
                      onClick={() => {
                        setCompanion(id);
                        playSound('pop');
                      }}
                    >
                      <AvatarPortrait id={id} size="100%" />
                      <span>{getAvatarName(id, english)}</span>
                    </button>
                  ))}
                </div>
              )}
              {errorMessage}
              <button className="setup-next" type="submit">
                {step === 3 ? text('Start quest', 'കളി തുടങ്ങാം') : text('Continue', 'തുടരാം')}
                <ArrowRight size={20} />
              </button>
            </form>
          )}
          {step > 0 && (
            <button className="setup-back" type="button" onClick={() => move(step - 1)}>
              <ArrowLeft size={18} />
              {text('Back', 'തിരികെ')}
            </button>
          )}
        </section>
      </div>
    </main>
  );
}
