import { getLevelCount, unitProgressKey } from '../data/questions';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { withParentPin, PARENT_KEY, CLOCK_KEY } from '../utils/familyControls';
import { normalizeEnergy, MAX_ENERGY } from '../utils/energy';
import { sanitizeText } from '../utils/security';
import { subscribeToContentUpdates } from '../services/contentSync';

const GameContext = createContext();

export const useGame = () => useContext(GameContext);

const DEFAULT_PROGRESS = {
  maths: { 1: 'current', 2: 'locked', 3: 'locked', 4: 'locked' },
  malayalam: { 1: 'current', 2: 'locked', 3: 'locked' },
  english: { 1: 'current', 2: 'locked', 3: 'locked' },
  evs: { 1: 'current', 2: 'locked', 3: 'locked' },
  gk: { 1: 'current', 2: 'locked', 3: 'locked' },
};

const STORAGE_KEY = 'orukkam_game_state';

const getLocalState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;
    const state = JSON.parse(saved);
    const oldLevels = state?.progress?.english;
    if (oldLevels && !state.englishQuestVersion && oldLevels[1] === 'completed') {
      const english = Object.fromEntries(Array.from({ length: 20 }, (_, i) => [i + 1, 'completed']));
      english[21] = oldLevels[2] === 'completed' ? 'completed' : 'current';
      english[22] = oldLevels[3] === 'completed' ? 'completed' : english[21] === 'completed' ? 'current' : 'locked';
      state.progress = { ...state.progress, english };
    }
    return state;
  } catch {
    return null;
  }
};

export const GameProvider = ({ children }) => {
  const [session, setSession] = useState(0);
  useEffect(() => {
    function onReset(event) {
      if (event.storageArea === localStorage && event.key === STORAGE_KEY && event.newValue === null)
        setSession(previous => previous + 1);
    }
    window.addEventListener('storage', onReset);
    return () => window.removeEventListener('storage', onReset);
  }, []);

  function resetProfile(pin) {
    return withParentPin(pin, () => {
      localStorage.removeItem(PARENT_KEY);
      localStorage.removeItem(CLOCK_KEY);
      localStorage.removeItem('orukkam_muted');
      localStorage.removeItem(STORAGE_KEY);
      setSession(previous => previous + 1);
    });
  }

  return <GameSession key={session} initialLearnerPath={session ? '/setup' : '/'} resetProfile={resetProfile}>{children}</GameSession>;
};

const GameSession = ({ children, initialLearnerPath, resetProfile }) => {
  const [localData] = useState(() => getLocalState() || {});

  // Student Identity & Device Registration
  const [isRegistered, setIsRegistered] = useState(Boolean(localData.isRegistered));
  const [name, setName] = useState(localData.name || '');
  const [parentName, setParentName] = useState(localData.parentName || '');
  const [parentConsent, setParentConsent] = useState(Boolean(localData.parentConsent));
  // Medium of Learning ('malayalam' | 'english')
  const [medium, setMedium] = useState(localData.medium || 'malayalam');

  // Game Progress
  const [xp, setXp] = useState(typeof localData.xp === 'number' ? localData.xp : 0);
  // Energy points (Replacing hearts with energy ⚡)
  const [energy, setEnergy] = useState(() => normalizeEnergy(localData.energy ?? localData.hearts));
  const [avatar, setAvatar] = useState(localData.avatar || 'tiger');
  const [progress, setProgress] = useState(localData.progress || DEFAULT_PROGRESS);

  // Real-Time Content Sync State (Instant reflection of teacher game updates)
  const [contentVersion, setContentVersion] = useState(0);
  const [lastContentUpdate, setLastContentUpdate] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeToContentUpdates((update) => {
      setContentVersion((v) => v + 1);
      setLastContentUpdate(update);
    });
    return () => unsubscribe();
  }, []);

  // Persist game state directly to this device's localStorage
  useEffect(() => {
    try {
      const stateToSave = {
        englishQuestVersion: 2,
        isRegistered,
        name,
        parentName,
        parentConsent,
        medium,
        xp,
        energy,
        hearts: energy,
        avatar,
        progress,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    } catch (e) {
      console.warn('Could not save to localStorage', e);
    }
  }, [isRegistered, name, parentName, parentConsent, medium, xp, energy, avatar, progress]);

  // Save profile and lock in device registration
  const saveProfile = async (profileData) => {
    setIsRegistered(true);
    const cleanName = sanitizeText(profileData.name || name, 40);
    const cleanParentName = sanitizeText(profileData.parentName || parentName, 40);

    if (profileData.name) setName(cleanName);
    if (profileData.avatar) setAvatar(profileData.avatar);
    if (profileData.parentName) setParentName(cleanParentName);
    if (profileData.parentConsent !== undefined) setParentConsent(profileData.parentConsent);
    if (profileData.medium) setMedium(profileData.medium);

    // Save strictly to local device storage only (DPDP compliant - Zero remote data collection)
    try {
      const updated = {
        englishQuestVersion: 2,
        isRegistered: true,
        name: cleanName,
        parentName: cleanParentName,
        parentConsent: profileData.parentConsent !== undefined ? profileData.parentConsent : parentConsent,
        medium: profileData.medium || medium,
        avatar: profileData.avatar || avatar,
        xp,
        energy,
        hearts: energy,
        progress,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const addXp = (amount) => {
    setXp(previous => previous + amount);
  };

  const loseEnergy = () => setEnergy(previous => Math.max(0, previous - 1));
  const earnEnergy = () => setEnergy(previous => Math.min(MAX_ENERGY, previous + 1));

  const completeLevel = (landId, levelId, progressId = landId) => {
    if (!landId || landId === 'daily') {
      addXp(50);
      return;
    }

    const currentLandProgress = progress[progressId] ? { ...progress[progressId] } : {};
    currentLandProgress[levelId] = 'completed';

    const nextLevel = parseInt(levelId) + 1;
    if (nextLevel <= getLevelCount(landId, progressId !== unitProgressKey(landId)) && currentLandProgress[nextLevel] !== 'completed') {
      currentLandProgress[nextLevel] = 'current';
    }

    const newProgress = {
      ...progress,
      [progressId]: currentLandProgress,
    };

    setProgress(newProgress);
    addXp(50);
  };

  const updateLevelStatus = (landId, levelId, status) => {
    if (status === 'completed') {
      completeLevel(landId, levelId);
      return;
    }

    if (!landId || landId === 'daily') return;

    const currentLandProgress = progress[landId] ? { ...progress[landId] } : {};
    currentLandProgress[levelId] = status;

    const newProgress = {
      ...progress,
      [landId]: currentLandProgress,
    };

    setProgress(newProgress);
  };

  const getLevelStatus = (landId, levelId) => {
    if (!progress[landId]) return levelId === 1 || levelId === '1' ? 'current' : 'locked';
    const saved = progress[landId][levelId];
    if (saved) return saved;
    // A learner may have finished the last quest before a new unit was released.
    return Number(levelId) === 1 || progress[landId][Number(levelId) - 1] === 'completed' ? 'current' : 'locked';
  };

  return (
    <GameContext.Provider
      value={{
        profileReady: Boolean(isRegistered && name && parentName && parentConsent),
        initialLearnerPath,
        isRegistered,
        name,
        setName,
        parentName,
        setParentName,
        parentConsent,
        setParentConsent,
        medium,
        setMedium,
        xp,
        energy,
        hearts: energy, // Alias for backward compatibility
        loseEnergy,
        loseHeart: loseEnergy, // Alias for backward compatibility
        earnEnergy,
        avatar,
        setAvatar,
        progress,
        contentVersion,
        lastContentUpdate,
        addXp,
        completeLevel,
        updateLevelStatus,
        getLevelStatus,
        saveProfile,
        resetProfile,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};
