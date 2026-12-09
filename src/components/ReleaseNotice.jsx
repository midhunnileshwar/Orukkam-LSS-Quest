import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useGame } from '../context/GameContext';

const seenKey = 'orukkam_last_release';

export default function ReleaseNotice() {
  const { pathname } = useLocation();
  const { medium } = useGame();
  const english = medium === 'english' || pathname === '/land/english';
  const [available, setAvailable] = useState('');
  const [dismissed, setDismissed] = useState('');
  const [updated, setUpdated] = useState(false);

  useEffect(() => {
    if (!import.meta.env.PROD) return;
    try {
      const last = localStorage.getItem(seenKey);
      setUpdated(Boolean(last && last !== __ORUKKAM_RELEASE__));
      localStorage.setItem(seenKey, __ORUKKAM_RELEASE__);
    } catch {
      /* Release checks also work without persistent storage. */
    }

    const controller = new AbortController();
    let checking = false;
    async function check() {
      if (document.hidden || checking) return;
      checking = true;
      try {
        const url = new URL(import.meta.env.BASE_URL + 'release.json', document.baseURI);
        url.searchParams.set('t', Date.now());
        const response = await fetch(url, { cache: 'no-store', signal: controller.signal });
        if (!response.ok) return;
        const { release } = await response.json();
        if (/^[a-f0-9]{40}$/.test(release) && !controller.signal.aborted) {
          setAvailable(release === __ORUKKAM_RELEASE__ ? '' : release);
        }
      } catch {
        /* Offline learners can continue playing. */
      } finally {
        checking = false;
      }
    }

    check();
    const timer = setInterval(check, 60000);
    document.addEventListener('visibilitychange', check);
    window.addEventListener('online', check);
    return () => {
      controller.abort();
      clearInterval(timer);
      document.removeEventListener('visibilitychange', check);
      window.removeEventListener('online', check);
    };
  }, []);

  const hasUpdate = available && dismissed !== available;
  if (
    pathname.startsWith('/quiz/') ||
    pathname === '/teacher-dashboard' ||
    (!hasUpdate && !updated)
  )
    return null;
  function applyUpdate() {
    const url = new URL(window.location.href);
    url.searchParams.set('release', available);
    window.location.replace(url.href);
  }
  return (
    <aside className="release-notice" lang={english ? 'en' : 'ml'}>
      <p role="status">
        {hasUpdate
          ? english
            ? 'An Orukkam update is ready. Your saved quests and XP carry over.'
            : 'ഒരുക്കത്തിന്റെ പുതിയ പതിപ്പ് ലഭ്യമാണ്. പൂർത്തിയാക്കിയ ക്വസ്റ്റുകളും XPയും തുടർന്നും ലഭിക്കും.'
          : english
          ? 'Orukkam is up to date.'
          : 'ഒരുക്കം പുതിയ പതിപ്പിലേക്ക് മാറി.'}
      </p>
      {hasUpdate && (
        <button onClick={applyUpdate}>{english ? 'Update now' : 'അപ്ഡേറ്റ് ചെയ്യാം'}</button>
      )}
      <button
        onClick={() => {
          setDismissed(available);
          setUpdated(false);
        }}
      >
        {hasUpdate ? (english ? 'Later' : 'പിന്നീട്') : english ? 'OK' : 'ശരി'}
      </button>
    </aside>
  );
}
