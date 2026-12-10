import { getLevelCount } from '../data/questions';
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Zap,
  Volume2,
  Printer,
  X,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { useSound } from '../context/SoundContext';
import { getQuestionsForLevel } from '../data/questions';
import { QuestResult, useQuestTravel } from '../components/QuestJourney';
import { questionNarration } from '../utils/narration';
import { reviewAnswer } from '../utils/reviewAnswer';
import { usePlayPaused } from '../components/PlayBreak';
import EnergyMeter from '../components/EnergyMeter';
import confetti from 'canvas-confetti';
import { isHumanInteraction, checkRateLimit } from '../utils/security';
import InteractiveQuestionRenderer from '../components/question_types/InteractiveQuestionRenderer';

export default function QuizGame() {
  const { landId, levelId } = useParams();
  const paused = usePlayPaused();
  const pauseRef = useRef(paused);
  pauseRef.current = paused;
  const waiting = useRef([]);
  const answered = useRef(false);
  const generation = useRef(0);
  const roundId = generation.current;
  const practiceLocked = useRef(false);
  const active = useRef(true);
  useEffect(() => {
    if (!paused) waiting.current.splice(0).forEach(callback => callback());
  }, [paused]);

  const feedbackTimers = useRef(new Set());
  useEffect(() => {
    active.current = true;
    const timers = feedbackTimers.current;
    return () => {
      active.current = false;
      timers.forEach(clearTimeout);
      timers.clear();
    };
  }, []);

  function afterFeedback(callback, delay) {
    const timer = setTimeout(() => {
      feedbackTimers.current.delete(timer);
      if (pauseRef.current) waiting.current.push(callback);
      else callback();
    }, delay);
    feedbackTimers.current.add(timer);
  }

  const navigate = useNavigate();
  const {
    addXp,
    energy,
    loseEnergy,
    earnEnergy,
    completeLevel,
    name,
    medium,
    lastContentUpdate,
  } = useGame();
  const { isMuted, stopSpeech, speakText, playSound, speakUKEnglish, speakMalayalam } = useSound();

  const quizMedium = landId === 'english' ? 'english' : medium;
  const isEnglish = quizMedium === 'english';
  const { travel, transition } = useQuestTravel(landId, isEnglish);

  const [levelData, setLevelData] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [result, setResult] = useState(null);

  // Quiz State
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [completed, setCompleted] = useState(false);

  // Requirement 2: Tracking missed questions to enforce 100% correct answers
  const [missedQuestions, setMissedQuestions] = useState([]);
  const [isMasteryMode, setIsMasteryMode] = useState(false);
  const [practiceResult, setPracticeResult] = useState('');
  const [practiceAttempt, setPracticeAttempt] = useState(0);
  const [rechargedQuestion, setRechargedQuestion] = useState(null);

  // Printable Revision Sheet
  const [showWorksheet, setShowWorksheet] = useState(false);

  const [timeLeft, setTimeLeft] = useState(30);
  const [fastAnswerBonus, setFastAnswerBonus] = useState(false);
  const [earnedXp, setEarnedXp] = useState(0);
  const [totalXpGained, setTotalXpGained] = useState(0);

  const isDaily = landId === 'daily' || levelId === 'mix';

  // Real-Time Content Sync State (alerts if teacher updates this level live)
  const [liveUpdateAlert, setLiveUpdateAlert] = useState(false);

  useEffect(() => {
    if (!lastContentUpdate) return;
    const isThisLevel =
      lastContentUpdate.landId === landId &&
      String(lastContentUpdate.levelId) === String(levelId);

    if (isThisLevel) {
      setLiveUpdateAlert(true);
      playSound('pop');
    }
  }, [lastContentUpdate, landId, levelId]);

  const handleReloadNewQuestions = () => {
    const data = getQuestionsForLevel(landId, levelId, quizMedium);
    if (data) {
      generation.current++;
      feedbackTimers.current.forEach(clearTimeout);
      feedbackTimers.current.clear();
      waiting.current = [];
      answered.current = false;
      practiceLocked.current = false;
      setMissedQuestions([]);
      setPracticeResult('');
      setRechargedQuestion(null);
      setIsMasteryMode(false);
      setPracticeAttempt(attempt => attempt + 1);
      setLevelData(data);
      setCurrentQuestionIndex(0);
      setSelectedOption(null);
      setShowExplanation(false);
      setResult(null);
      setTimeLeft(30);
      setLiveUpdateAlert(false);
      playSound('correct');
    }
  };

  useEffect(() => {
    const data = getQuestionsForLevel(landId, levelId, quizMedium);
    setLevelData(data);
    setCurrentQuestionIndex(0);
    setTimeLeft(30);
    setSelectedOption(null);
    setResult(null);
    setTotalXpGained(0);
    setShowExplanation(false);
    setCompleted(false);
    setMissedQuestions([]);
    setIsMasteryMode(false);
    answered.current = false;
    practiceLocked.current = false;
    setPracticeResult('');
    setRechargedQuestion(null);
  }, [landId, levelId, quizMedium]);

  const [reading, setReading] = useState(false);
  const [speechError, setSpeechError] = useState(false);
  const readRequest = useRef(0);
  useEffect(() => {
    if (paused) {
      readRequest.current++;
      setReading(false);
      stopSpeech();
    }
  }, [paused, stopSpeech]);
  const questionId = levelData?.questions?.[currentQuestionIndex]?.id;
  useEffect(() => {
    setReading(false);
    setSpeechError(false);
    return () => {
      readRequest.current++;
      stopSpeech();
    };
  }, [questionId, levelId, landId, isMuted, stopSpeech]);

  useEffect(() => {
    if (paused || reading || !levelData?.questions?.[currentQuestionIndex] || answered.current ||
      completed || showExplanation || isMasteryMode || rechargedQuestion || energy <= 0) return;
    const timer = setTimeout(() => {
      if (pauseRef.current || answered.current) return;
      if (timeLeft <= 1) { setTimeLeft(0); handleTimeOut(); }
      else setTimeLeft(timeLeft - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [paused, reading, timeLeft, levelData, currentQuestionIndex, selectedOption, completed, showExplanation, isMasteryMode, rechargedQuestion, energy]);

  const currentQuestion = levelData?.questions?.[currentQuestionIndex];

  // Auto-read question text when audio button clicked
  const handleReadQuestion = () => {
    const request = ++readRequest.current;
    if (reading) {
      stopSpeech();
      setReading(false);
      return;
    }
    setSpeechError(false);
    const started = speakText(questionNarration(currentQuestion), isEnglish ? 'en-IN' : 'ml-IN', error => {
      if (request !== readRequest.current) return;
      setReading(false);
      if (error && error !== 'interrupted' && error !== 'canceled') setSpeechError(true);
    });
    setReading(started);
    if (!started) setSpeechError(true);
  };

  const handleTimeOut = () => {
    if (answered.current || pauseRef.current) return;
    answered.current = true;
    playSound('wrong');
    loseEnergy();

    if (currentQuestion) {
      setMissedQuestions((prev) => {
        if (!prev.find((q) => q.id === currentQuestion.id)) {
          return [...prev, currentQuestion];
        }
        return prev;
      });
    }

    if (isEnglish) {
      speakUKEnglish('Time is up! Let us see the right answer.');
    } else {
      speakMalayalam('സമയം കഴിഞ്ഞു! ഉത്തരം ശ്രദ്ധിക്കൂ.');
    }

    setResult('wrong');
    setShowExplanation(true);
  };

  const handleAnswerSubmit = (isAnswerCorrect, userChoice, event) => {
    if (!active.current || generation.current !== roundId) return;
    if (pauseRef.current) {
      waiting.current.push(() => handleAnswerSubmit(isAnswerCorrect, userChoice, event));
      return;
    }
    // Bot check: block synthetic / automated browser dispatch events
    if (event && !isHumanInteraction(event)) {
      return;
    }

    // Rate limiting: throttle interactions
    if (!checkRateLimit('quiz_answer_submit', 1, 300)) {
      return;
    }

    if (answered.current || selectedOption || showExplanation) return;
    answered.current = true;

    readRequest.current++;
    stopSpeech();
    setReading(false);
    setSelectedOption(userChoice || 'answered');
    playSound('click');

    setIsCorrect(isAnswerCorrect);
    setResult(isAnswerCorrect ? 'correct' : 'wrong');

    if (isAnswerCorrect) {
      playSound('correct');
      const isFast = timeLeft >= 22;
      const xpAmount = isFast ? 15 : 10;
      setEarnedXp(xpAmount);
      setTotalXpGained((prev) => prev + xpAmount);
      setFastAnswerBonus(isFast);
      addXp(xpAmount);

      if (isEnglish) {
        const ukPraises = [
          'Splendid! Well done!',
          'Brilliant! That is correct!',
          'Marvellous work!',
          'Outstanding! Keep it up!',
          'Spot on! Excellent!',
        ];
        speakUKEnglish(ukPraises[Math.floor(Math.random() * ukPraises.length)]);
      } else {
        const mlPraises = [
          'മിടുക്കൻ! ശരിയായ ഉത്തരം!',
          'സൂപ്പർ! വളരെ നന്ന്!',
          'അസ്സലായിരിക്കുന്നു!',
          'ഗ്രേറ്റ് ജോബ്!',
        ];
        speakMalayalam(mlPraises[Math.floor(Math.random() * mlPraises.length)]);
      }

      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#4ade80', '#fbbf24', '#60a5fa'],
      });

      afterFeedback(() => {
        nextQuestion();
      }, 1800);
    } else {
      // Wrong answer - Log question for mastery enforcement
      if (currentQuestion) {
        setMissedQuestions((prev) => {
          if (!prev.find((q) => q.id === currentQuestion.id)) {
            return [...prev, currentQuestion];
          }
          return prev;
        });
      }

      playSound('wrong');
      loseEnergy();

      if (isEnglish) {
        speakUKEnglish('Never mind! Let us check the correct answer.');
      } else {
        speakMalayalam('സാരമില്ല! നമുക്ക് ശരിയായ ഉത്തരം നോക്കാം.');
      }

      setShowExplanation(true);
    }
  };

  const nextQuestion = (remainingMisses = missedQuestions) => {
    generation.current++;
    answered.current = false;
    setSelectedOption(null);
    setIsCorrect(null);
    setShowExplanation(false);
    setResult(null);
    setFastAnswerBonus(false);
    setEarnedXp(0);
    setTimeLeft(30);

    if (currentQuestionIndex < (levelData?.questions?.length || 0) - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Reached end of question list
      // REQUIREMENT 2: Without answering 100% of questions correctly, NEVER allow moving to the next level!
      if (remainingMisses.length > 0) {
        // Switch to mastery mode where child must solve missed questions correctly
        setIsMasteryMode(true);
        setPracticeResult('');
        practiceLocked.current = false;
        if (isEnglish) {
          speakUKEnglish(
            'You must answer all questions correctly to complete this level! Let us solve the remaining questions.'
          );
        } else {
          speakMalayalam(
            'ഈ ലെവൽ പൂർത്തിയാക്കാൻ എല്ലാ ചോദ്യങ്ങൾക്കും ശരിയായ ഉത്തരം നൽകണം! തെറ്റിയ ചോദ്യങ്ങൾ ശരിയുത്തരം നൽകി പൂർത്തിയാക്കൂ.'
          );
        }
      } else {
        // Complete Victory: 100% score achieved!
        triggerLevelVictory();
      }
    }
  };

  const triggerLevelVictory = () => {
    playSound('levelUp');
    setCompleted(true);
    setIsMasteryMode(false);
    confetti({
      disableForReducedMotion: true,
      particleCount: 55,
      spread: 160,
      origin: { y: 0.4 },
      colors: ['#ffcf65', '#b296df', '#72c6af'],
    });

    if (isEnglish) {
      speakUKEnglish(
        `Congratulations ${name || 'champion'}! You have answered all questions correctly and completed this level!`
      );
    } else {
      speakMalayalam(`അഭിനന്ദനങ്ങൾ ${name || 'കൂട്ടുകാരാ'}! നിങ്ങൾ ഈ ലെവൽ വിജയകരമായി പൂർത്തിയാക്കി!`);
    }

    completeLevel(landId, levelId);
  };

  const handleReturnNavigation = () => {
    if (isDaily) {
      navigate('/map');
    } else {
      navigate(`/land/${landId}`);
    }
  };

  const handleGoToNextLevel = () => {
    const nextLevel = parseInt(levelId) + 1;
    if (nextLevel <= getLevelCount(landId) && !isDaily) {
      travel(nextLevel);
    } else {
      handleReturnNavigation();
    }
  };

  // Review the question that used the last cell, or the first missed question at level end.
  const recharging = energy === 0 || Boolean(rechargedQuestion);
  const practiceQuestion = recharging ? (rechargedQuestion || currentQuestion) : missedQuestions[0];
  const practice = practiceQuestion && (recharging || isMasteryMode);
  function checkPractice(correct) {
    if (!active.current || practiceLocked.current || !practiceQuestion) return;
    if (pauseRef.current) { waiting.current.push(() => checkPractice(correct)); return; }
    practiceLocked.current = true;
    setPracticeResult(correct ? 'correct' : 'wrong');
    if (!correct) {
      playSound('wrong');
      return;
    }
    if (recharging) setRechargedQuestion(practiceQuestion);
    earnEnergy();
    playSound('energyRecharge');
  }

  function continuePractice() {
    if (!practiceLocked.current) return;
    practiceLocked.current = false;
    setPracticeResult('');
    setPracticeAttempt(attempt => attempt + 1);
    if (practiceResult !== 'correct') return;
    const remaining = missedQuestions.filter(question => question.id !== practiceQuestion.id);
    setMissedQuestions(remaining);
    if (recharging) {
      setRechargedQuestion(null);
      nextQuestion(remaining);
    } else if (!remaining.length) triggerLevelVictory();
  }

  if (practice) {
    return <main className="energy-review" lang={isEnglish ? 'en' : 'ml'}><section className="energy-lesson">
      <header><h2>{recharging
        ? (isEnglish ? 'Recharge your energy' : 'ഊർജ്ജം വീണ്ടെടുക്കാം')
        : (isEnglish ? 'Practise once more' : 'ഒരിക്കൽക്കൂടി പരിശീലിക്കാം')}</h2>
        <EnergyMeter energy={energy} english={isEnglish} /></header>
      <p>{isEnglish ? 'Read the hint and try again. A correct answer restores one energy cell, up to five.' :
        'സൂചന വായിച്ച് വീണ്ടും ശ്രമിക്കൂ. ശരിയുത്തരം നൽകിയാൽ ഒരു യൂണിറ്റ് ഊർജ്ജം വീണ്ടെടുക്കാം. പരമാവധി അഞ്ച്.'}</p>
      {practiceQuestion.explanation && <p className="study-note">{practiceQuestion.explanation}</p>}
      <div className="study-question">
        <h3>{practiceQuestion.text || practiceQuestion.instruction || practiceQuestion.title}</h3>
        <InteractiveQuestionRenderer key={practiceQuestion.id + ':' + practiceAttempt}
          question={practiceQuestion} isEnglish={isEnglish} selectedOption={practiceResult || null}
          result={practiceResult} disabled={Boolean(practiceResult)} onAnswer={checkPractice} />
      </div>
      {practiceResult && <><p role="status">{practiceResult === 'correct'
        ? (isEnglish ? 'You got it! Your energy is ' + energy + '/5.' : 'ശരിയുത്തരം! ഇപ്പോഴത്തെ ഊർജ്ജം ' + energy + '/5.')
        : (isEnglish ? 'Take another look at the hint. You can try again.' : 'സൂചന ഒന്നുകൂടി വായിച്ച് വീണ്ടും ശ്രമിക്കൂ.')}</p>
        <button className="energy-continue" onClick={continuePractice}>{practiceResult === 'correct'
          ? (isEnglish ? 'Continue' : 'തുടരാം') : (isEnglish ? 'Try again' : 'വീണ്ടും ശ്രമിക്കാം')}</button></>}
    </section></main>;
  }

  if (completed) {
    const nextLevel = parseInt(levelId) + 1;
    const hasNextLevel = nextLevel <= getLevelCount(landId) && !isDaily;

    return (
      <div lang={isEnglish ? 'en' : 'ml'} className="quest-finish">
        <QuestResult landId={landId} level={levelId} english={isEnglish} xp={totalXpGained + 50}
          count={levelData?.questions.length || 0} next={hasNextLevel ? nextLevel : null}
          onNext={handleGoToNextLevel} onBack={handleReturnNavigation} onReview={()=>setShowWorksheet(true)}/>
        {transition}

        {/* Printable Revision Worksheet Modal */}
        <AnimatePresence>
          {showWorksheet && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            >
              <div className="bg-white text-slate-900 rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border-4 border-indigo-500">
                <div className="p-4 bg-indigo-600 text-white flex items-center justify-between print:hidden">
                  <div className="flex items-center space-x-2">
                    <BookOpen size={22} />
                    <span className="font-black text-lg">
                      {isEnglish ? 'What I Have Learned' : 'ഞാൻ പഠിച്ച കാര്യങ്ങൾ'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => window.print()}
                      className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 px-4 py-2 rounded-xl font-black text-xs flex items-center space-x-1.5 shadow transition"
                    >
                      <Printer size={16} />
                      <span>{isEnglish ? 'Print / Save PDF' : 'പ്രിന്റ് / സേവ് PDF'}</span>
                    </button>
                    <button
                      aria-label={isEnglish ? 'Close answer review' : 'ഉത്തരങ്ങൾ അടയ്ക്കുക'}
                      onClick={() => setShowWorksheet(false)}
                      className="p-2 hover:bg-white/20 rounded-full transition"
                    >
                      <X size={22} />
                    </button>
                  </div>
                </div>

                <div id="printable-worksheet" className="p-6 sm:p-8 overflow-y-auto space-y-6">
                  <div className="border-b-4 border-indigo-600 pb-4 text-center">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1 font-bold">
                      <span>LSS Quest • Primary Learning</span>
                      <span>{new Date().toLocaleDateString()}</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-indigo-700">
                      {isEnglish ? 'What I Have Learned' : 'ഞാൻ പഠിച്ച കാര്യങ്ങൾ'}
                    </h2>
                    <p className="text-sm font-bold text-slate-600 mt-1">
                      {levelData?.title || `Level ${levelId}`}
                    </p>

                    <div className="mt-3 flex items-center justify-center space-x-4 bg-indigo-50 p-2 rounded-xl text-xs sm:text-sm font-bold text-indigo-950">
                      <span>👤 {isEnglish ? 'Student' : 'വിദ്യാർത്ഥി'}: {name || 'LSS Scholar'}</span>
                      <span>⭐ Score: 100% Correct</span>
                      <span>🛡️ Status: Completed</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {levelData?.questions?.map((q, idx) => {
                      return (
                        <div
                          key={q.id || idx}
                          className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 page-break-inside-avoid"
                        >
                          <div className="flex items-start space-x-2 mb-2">
                            <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-black text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <h4 className="font-black text-slate-800 text-sm sm:text-base leading-snug">
                              {questionNarration(q)}
                            </h4>
                          </div>

                          <div className="ml-8 space-y-1.5">
                            <div className="flex items-center space-x-2 text-emerald-700 font-black text-xs sm:text-sm bg-emerald-50 p-2 rounded-xl border border-emerald-200">
                              <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
                              <span>
                                {isEnglish ? 'Correct Answer: ' : 'ശരിയായ ഉത്തരം: '}
                                {reviewAnswer(q, isEnglish)}
                              </span>
                            </div>

                            {q.explanation && (
                              <p className="text-xs text-slate-600 bg-white p-2.5 rounded-xl border border-slate-200 leading-relaxed font-semibold">
                                <span className="font-bold text-indigo-600">
                                  {isEnglish ? 'Learning Note: ' : 'പഠനക്കുറിപ്പ്: '}
                                </span>
                                {q.explanation}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="border-t-2 border-slate-200 pt-4 text-center text-[10px] text-slate-400">
                    Generated locally on student device • DPDP Act 2023 Compliant • Orukkam LSS Quest
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Content Missing / Work In Progress
  if (!levelData) {
    return (
      <div lang={isEnglish ? 'en' : 'ml'} className="quiz-studio min-h-screen bg-slate-900 flex items-center justify-center p-6">
        <div className="bg-slate-800 p-8 rounded-3xl border-4 border-slate-700 text-white text-xl font-bold text-center max-w-md">
          <p className="text-4xl mb-4">🚧</p>
          <p className="mb-2">{isEnglish ? 'Questions preparing...' : 'ചോദ്യങ്ങൾ തയ്യാറാകുന്നു...'}</p>
          <p className="text-slate-400 text-sm mb-6">
            {isEnglish
              ? `Questions coming soon for Level ${levelId}`
              : `Level ${levelId}-ലേക്കുള്ള ചോദ്യങ്ങൾ ഉടൻ ലഭ്യമാകും`}
          </p>
          <button
            onClick={() => navigate(-1)}
            className="bg-candy-blue text-white px-8 py-3 rounded-2xl text-base font-black shadow-cartoon hover:scale-105 active:scale-95 transition"
          >
            {isEnglish ? '← Go Back' : '← തിരികെ പോകാം (Go Back)'}
          </button>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div lang={isEnglish ? 'en' : 'ml'} className="quiz-studio min-h-screen bg-slate-900 flex items-center justify-center text-white font-black text-2xl animate-pulse">
        {isEnglish ? 'Loading Question...' : 'ചോദ്യം ഒരുങ്ങുന്നു...'}
      </div>
    );
  }

  // =========================================================================
  // NORMAL QUIZ GAME VIEW
  // =========================================================================
  return (
    <div lang={isEnglish ? 'en' : 'ml'} className="quiz-studio min-h-screen bg-slate-900 flex flex-col items-center relative overflow-hidden select-none">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 2px, transparent 2px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Top Bar with Energy Bolts */}
      <div className="w-full p-4 flex justify-between items-center text-white z-10 relative max-w-2xl">
        <button
          onClick={handleReturnNavigation}
          className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition shadow-lg border-2 border-white/10 active:scale-95"
          title={isEnglish ? 'Go Back' : 'തിരികെ പോകാം'}
        >
          <ArrowLeft size={28} />
        </button>

        <EnergyMeter energy={energy} english={isEnglish} />

        <div
          className={`font-mono text-xl sm:text-2xl font-black px-4 py-2 rounded-full border-2 border-white/50 shadow-cartoon transition-colors ${
            timeLeft <= 5 ? 'bg-candy-red text-white animate-pulse' : 'bg-candy-blue text-white'
          }`}
        >
          ⏳ {timeLeft}s
        </div>

        <div className="bg-candy-green text-white px-4 py-2 rounded-full font-black text-base sm:text-lg shadow-cartoon border-2 border-white/50">
          {currentQuestionIndex + 1}/{levelData?.questions?.length || 0}
        </div>
      </div>

      {/* Question Card */}
      <div className="flex-1 w-full max-w-lg px-4 py-2 flex flex-col justify-center relative z-10">
        {/* Real-Time Teacher Update Notification Banner */}
        <AnimatePresence>
          {liveUpdateAlert && (
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.95 }}
              className="w-full bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-950 border-2 border-yellow-400 p-3.5 rounded-2xl shadow-2xl flex items-center justify-between gap-3 text-white mb-4 z-40"
            >
              <div className="flex items-center space-x-2.5">
                <span className="text-2xl animate-bounce">📢</span>
                <div>
                  <p className="font-extrabold text-xs text-yellow-300">
                    {isEnglish
                      ? 'Teacher updated this level live!'
                      : 'അധ്യാപകൻ പുതിയ ചോദ്യങ്ങൾ അപ്ഡേറ്റ് ചെയ്തു!'}
                  </p>
                  <p className="text-[11px] text-purple-200">
                    {isEnglish
                      ? 'Fresh questions are ready to play.'
                      : 'പുതിയ ചോദ്യങ്ങൾ ഇപ്പോൾ തത്സമയം കളിക്കാം.'}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-1.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={handleReloadNewQuestions}
                  className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black text-xs px-3 py-1.5 rounded-xl shadow active:scale-95 transition"
                >
                  {isEnglish ? 'Update ⚡' : 'മാറ്റുക ⚡'}
                </button>
                <button
                  type="button"
                  onClick={() => setLiveUpdateAlert(false)}
                  className="p-1 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white"
                  aria-label="Dismiss"
                >
                  <X size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="prompt-sheet">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              {levelData.title || `Level ${levelId}`}
            </span>
            <button
              onClick={handleReadQuestion}
              disabled={Boolean(selectedOption)}
              aria-pressed={reading}
              className="flex items-center space-x-1 bg-indigo-600/80 hover:bg-indigo-500 text-white px-3 py-1 rounded-full text-xs font-bold active:scale-95 transition"
            >
              <Volume2 size={16} />
              <span>{reading ? (isEnglish ? 'Stop' : 'നിർത്താം') : (isEnglish ? 'Listen' : 'കേൾക്കാം')}</span>
            </button>
          </div>

          {speechError && <p role="status">{isMuted
            ? (isEnglish ? 'Sound is muted. Turn it on in the subject map.' : 'ശബ്ദം ഓഫാണ്. വിഷയങ്ങളുടെ പേജിൽ ശബ്ദം ഓൺ ചെയ്യൂ.')
            : (isEnglish ? 'Read-aloud is unavailable on this device.' : 'ഈ ഉപകരണത്തിൽ വായിച്ചുകേൾപ്പിക്കാൻ കഴിയുന്നില്ല.')}</p>}
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 text-center leading-relaxed drop-shadow-sm font-chembakam my-2">
            {currentQuestion.instruction || currentQuestion.title || currentQuestion.text}
          </h2>
        </div>

        {/* Dynamic Multi-Format Interactive Question Engine */}
        <div className="w-full relative">
          <InteractiveQuestionRenderer
            isEnglish={isEnglish}
            key={currentQuestion.id}
            question={currentQuestion}
            selectedOption={selectedOption}
            result={result}
            onAnswer={handleAnswerSubmit}
            disabled={!!selectedOption || showExplanation}
          />

          <AnimatePresence>
            {selectedOption && isCorrect && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: -40 }}
                exit={{ opacity: 0, y: -80 }}
                transition={{ duration: 0.7, type: 'spring' }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center z-50"
              >
                <div className="text-6xl mb-1 animate-bounce">🌟</div>
                <div className="bg-white/95 backdrop-blur-sm px-6 py-2 rounded-full border-4 border-candy-yellow shadow-2xl flex flex-col items-center">
                  {fastAnswerBonus && (
                    <span className="text-candy-red font-black text-sm animate-pulse">
                      ⚡ FAST ANSWER!
                    </span>
                  )}
                  <span className="text-candy-green font-black text-2xl">+{earnedXp} XP!</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Explanation Modal */}
      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[2.5rem] p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.3)] z-50 border-t-8 border-candy-red max-w-xl mx-auto"
          >
            <div className="w-16 h-1.5 bg-slate-200 rounded-full mx-auto mb-4" />

            <div className="flex items-center space-x-3 mb-3">
              <Zap className="text-candy-red fill-current animate-pulse" size={28} />
              <h3 className="text-2xl font-black text-slate-800">
                {isEnglish ? 'Let us check the answer! 💡' : 'ശരിയായ ഉത്തരം നോക്കാം! 💡'}
              </h3>
            </div>

            <p className="text-slate-700 text-base sm:text-lg font-bold mb-6 leading-relaxed bg-red-50 p-4 rounded-2xl border-l-4 border-candy-red">
              {currentQuestion.explanation ||
                (isEnglish
                  ? 'Good try! Look at the explanation carefully.'
                  : 'ശ്രമിച്ചത് നല്ല കാര്യം! അടുത്ത ചോദ്യത്തിൽ കൂടുതൽ ശ്രദ്ധിക്കാം.')}
            </p>

            <button
              onClick={() => nextQuestion()}
              className="w-full bg-candy-green hover:bg-candy-green/90 text-white font-black py-4 rounded-2xl shadow-cartoon text-xl active:translate-y-1 border-b-4 border-green-700 transition-all"
            >
              {isEnglish ? 'Continue ➔' : 'തുടരാം ➔ (Continue)'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
