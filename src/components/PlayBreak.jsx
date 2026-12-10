import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Leaf, ShieldCheck } from 'lucide-react';
import ParentPinForm from './ParentPinForm';
import {
  CLOCK_KEY,
  EXTRA_MINUTES,
  PARENT_KEY,
  extendClock,
  hasParentPin,
  readClock,
  registerPin,
  tickClock,
} from '../utils/familyControls';
import { useGame } from '../context/GameContext';
import { useSound } from '../context/SoundContext';
import './play-break.css';

const PauseContext = createContext(false);
export const usePlayPaused = () => useContext(PauseContext);

export default function PlayBreak({ home, english, children }) {
  const { saveProfile } = useGame();
  const { stopSpeech } = useSound();
  const [registered, setRegistered] = useState(hasParentPin);
  const [clock, setClock] = useState(readClock);
  const [now, setNow] = useState(Date.now);
  const [hidden, setHidden] = useState(document.hidden);
  const [unlock, setUnlock] = useState(false);
  const [minutes, setMinutes] = useState(5);
  const [setupEnglish, setSetupEnglish] = useState(english);
  const last = useRef(null);
  const breakActive = !home && registered && clock.breakUntil > now;
  useEffect(() => {
    function sync(event) {
      if (event.key === PARENT_KEY) setRegistered(hasParentPin());
      if (event.key === CLOCK_KEY) {
        setClock(readClock());
        setNow(Date.now());
      }
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  useEffect(() => {
    if (!registered || home) return;
    let alive = true;
    last.current = document.hidden ? null : Date.now();
    function tick() {
      const time = Date.now(),
        start = last.current;
      last.current = document.hidden ? null : time;
      setHidden(document.hidden);
      tickClock(start, time).then((state) => {
        if (alive) {
          setClock(state);
          setNow(time);
        }
      });
    }
    tick();
    const timer = setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
    return () => {
      alive = false;
      if (last.current !== null) tickClock(last.current, Date.now());
      last.current = null;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [home, registered]);
  useEffect(() => {
    if (breakActive || hidden) stopSpeech();
    if (!breakActive) setUnlock(false);
  }, [breakActive, hidden, stopSpeech]);

  if (!home && !registered) {
    return (
      <section className="family-page" lang={setupEnglish ? 'en' : 'ml'}>
        <div className="family-card">
          <ShieldCheck className="family-icon" />
          <button className="family-language" onClick={() => setSetupEnglish(!setupEnglish)}>
            {setupEnglish ? 'മലയാളം' : 'English'}
          </button>
          <h1>{setupEnglish ? 'Set a parent PIN' : 'രക്ഷിതാവിന്റെ PIN സജ്ജമാക്കാം'}</h1>
          <p>
            {setupEnglish
              ? 'Parent or guardian: choose four digits and enter them twice. Remember your PIN. You will need it to add play time or erase the profile. After 20 minutes of play, the game pauses for 5 minutes.'
              : 'രക്ഷിതാവ് നാല് അക്കങ്ങളുള്ള PIN തിരഞ്ഞെടുത്ത് രണ്ടുതവണ നൽകുക. ഈ PIN ഓർത്തുവയ്ക്കുക. കളിസമയം കൂട്ടാനും പ്രൊഫൈൽ മായ്ക്കാനും ഇത് വേണം. 20 മിനിറ്റ് കളിച്ചാൽ 5 മിനിറ്റ് ഇടവേള ലഭിക്കും.'}
          </p>
          <ParentPinForm
            setup
            english={setupEnglish}
            label={setupEnglish ? 'Save PIN and continue' : 'PIN സൂക്ഷിച്ച് തുടരാം'}
            submit={async (pin, again) => {
              const result = await registerPin(pin, again);
              if (result === 'ok') {
                await saveProfile({ medium: setupEnglish ? 'english' : 'malayalam' });
                setRegistered(true);
              }
              return result;
            }}
          />
        </div>
      </section>
    );
  }
  const seconds = Math.max(0, Math.ceil((clock.breakUntil - now) / 1000));
  return (
    <PauseContext.Provider value={breakActive || hidden}>
      <div hidden={breakActive}>{children}</div>
      {breakActive && (
        <section className="family-page" lang={english ? 'en' : 'ml'}>
          <div className="family-card">
            <Leaf className="family-icon" />
            <h1>{english ? 'Time for a break' : 'അൽപ്പം വിശ്രമിക്കാം'}</h1>
            <p>
              {english
                ? 'Put the screen down and stretch. Your game will be ready here.'
                : 'സ്ക്രീനിൽ നിന്ന് കണ്ണെടുക്കൂ. അൽപ്പം എഴുന്നേറ്റ് നടക്കാം. കളി ഇവിടെ കാത്തിരിക്കും.'}
            </p>
            <strong className="break-clock" role="timer">
              {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
            </strong>
            {unlock ? (
              <ParentPinForm
                english={english}
                label={english ? 'Add play time' : 'കളിസമയം കൂട്ടാം'}
                cancel={() => setUnlock(false)}
                submit={async (pin) => {
                  const result = await extendClock(pin, minutes);
                  setClock(readClock());
                  setNow(Date.now());
                  return result;
                }}
              >
                <label>
                  {english ? 'Extra minutes' : 'അധിക സമയം'}
                  <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
                    {EXTRA_MINUTES.map((m) => (
                      <option key={m} value={m}>
                        {m} {english ? 'minutes' : 'മിനിറ്റ്'}
                      </option>
                    ))}
                  </select>
                </label>
              </ParentPinForm>
            ) : (
              <button className="family-primary" onClick={() => setUnlock(true)}>
                {english ? 'Parent: add minutes' : 'രക്ഷിതാവിന് സമയം കൂട്ടാം'}
              </button>
            )}
          </div>
        </section>
      )}
    </PauseContext.Provider>
  );
}
