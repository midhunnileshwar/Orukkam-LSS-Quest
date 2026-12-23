import { EXTRA, levelTarget, getLevelCount, unitProgressKey } from '../data/questions';
import ShapeDiagram from '../components/ShapeDiagram';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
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
import { learningNote, reviewAnswer } from '../utils/reviewAnswer';
import { usePlayPaused } from '../components/PlayBreak';
import { QuestionReport, ReportButton } from '../components/QuestionReport';
import AnswerFeedback from '../components/AnswerFeedback';
import { questionChoices } from '../utils/questionChoices';
import EnergyMeter from '../components/EnergyMeter';
import confetti from 'canvas-confetti';
import { isHumanInteraction, checkRateLimit } from '../utils/security';
import InteractiveQuestionRenderer from '../components/question_types/InteractiveQuestionRenderer';

// Remember only the last displayed order for each question during this visit.
const lastOrders = new Map();

export default function QuizGame() {
  const { landId, levelId } = useParams();
  const screenPaused = usePlayPaused();
  const [report, setReport] = useState(null);
  const [reported, setReported] = useState({});
  const paused = screenPaused || Boolean(report);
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
    avatar,
    medium,
    lastContentUpdate,
  } = useGame();
  const { isMuted, stopSpeech, speakText, playSound, speakUKEnglish, speakMalayalam } = useSound();

  const extra = levelId === EXTRA;
  const levelNumber = parseInt(levelId, 10);
  const levelCount = getLevelCount(landId);
  const quizMedium = landId === 'english' ? 'english' :
    landId === 'malayalam' && !extra ? 'malayalam' : medium;
  const [levelData, setLevelData] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const [result, setResult] = useState(null);

  // Quiz State
  const [selectedOption, setSelectedOption] = useState(null);
  const showExplanation = result === 'wrong' || result === 'timeout';
  const [completed, setCompleted] = useState(false);

  // Requirement 2: Tracking missed questions to enforce 100% correct answers
  const [missedQuestions, setMissedQuestions] = useState([]);
  const [isMasteryMode, setIsMasteryMode] = useState(false);
  const [practiceResult, setPracticeResult] = useState('');
  const [practiceChoice, setPracticeChoice] = useState(null);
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
      String(levelTarget(landId, lastContentUpdate.levelId)) === String(levelId);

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

  // Review the question that used the last cell, or the first missed question at level end.
  const recharging = energy === 0 || Boolean(rechargedQuestion);
  const practiceQuestion = recharging ? (rechargedQuestion || currentQuestion) : missedQuestions[0];
  const practice = Boolean(practiceQuestion && !showExplanation && (recharging || isMasteryMode));
  const visibleQuestion = completed ? null : practice ? practiceQuestion : currentQuestion;
  const isEnglish = quizMedium === 'english' && visibleQuestion?.language !== 'ml';
  const { travel, transition } = useQuestTravel(landId, isEnglish);
  const quizStart = useRef(null);
  React.useLayoutEffect(() => {
    const pane = quizStart.current?.closest('.learner-scroll');
    if (pane) pane.scrollTop = 0;
  }, [visibleQuestion?.id, practice, practiceAttempt]);

  // Auto-read question text when audio button clicked
  const handleReadQuestion = () => {
    const request = ++readRequest.current;
    if (reading) {
      stopSpeech();
      setReading(false);
      return;
    }
    setSpeechError(false);
    const started = speakText(questionNarration(view), isEnglish ? 'en-IN' : 'ml-IN', error => {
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
    setResult('timeout');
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
    setSelectedOption(userChoice ?? 'answered');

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
          'മിടുക്ക്! ശരിയായ ഉത്തരം!',
          'സൂപ്പർ! വളരെ നന്ന്!',
          'അസ്സലായിരിക്കുന്നു!',
          'ഗ്രേറ്റ് ജോബ്!',
        ];
        speakMalayalam(mlPraises[Math.floor(Math.random() * mlPraises.length)]);
      }

      afterFeedback(() => {
        nextQuestion();
      }, 2100);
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
    }
  };

  const nextQuestion = (remainingMisses = missedQuestions) => {
    generation.current++;
    answered.current = false;
    setSelectedOption(null);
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
            'You must answer all questions correctly to finish! Let us solve the remaining questions.'
          );
        } else {
          speakMalayalam(
            'കളി പൂർത്തിയാക്കാൻ എല്ലാ ചോദ്യങ്ങൾക്കും ശരിയായ ഉത്തരം നൽകണം! തെറ്റിയ ചോദ്യങ്ങൾ ശരിയുത്തരം നൽകി പൂർത്തിയാക്കൂ.'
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
        `Congratulations ${name || 'champion'}! You have answered all questions correctly and finished!`
      );
    } else {
      speakMalayalam(`അഭിനന്ദനങ്ങൾ ${name || 'കൂട്ടുകാരാ'}! എല്ലാ ഉത്തരങ്ങളും ശരിയായി!`);
    }

    if (extra) addXp(50);
    else completeLevel(landId, levelId, unitProgressKey(landId));
  };

  const handleReturnNavigation = () => {
    if (isDaily) {
      navigate('/map');
    } else {
      navigate(`/land/${landId}`);
    }
  };

  const handleGoToNextLevel = () => {
    const nextLevel = levelNumber + 1;
    if (!extra && !isDaily && nextLevel <= levelCount) {
      travel(nextLevel);
    } else {
      handleReturnNavigation();
    }
  };

  // Deal once per attempt, independent of countdown, audio, energy and screen-break updates.
  const { view, order } = useMemo(
    () => questionChoices(visibleQuestion, lastOrders.get(visibleQuestion?.id)),
    [visibleQuestion, practice, practiceAttempt]
  );
  useEffect(() => {
    if (order) lastOrders.set(visibleQuestion.id, order);
  }, [visibleQuestion, order]);

  function continueAfterMiss() {
    if (!showExplanation || pauseRef.current) return;
    if (energy === 0) {
      // Acknowledge the explanation before presenting this same question for a recharge.
      setResult(null);
      setSelectedOption(null);
    } else nextQuestion();
  }

  function checkPractice(correct, choice) {
    if (!active.current || practiceLocked.current || !practiceQuestion) return;
    if (pauseRef.current) { waiting.current.push(() => checkPractice(correct, choice)); return; }
    practiceLocked.current = true;
    setPracticeChoice(choice);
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
    if (!practiceLocked.current || pauseRef.current) return;
    setPracticeChoice(null);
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

  function flag(q) {
    const english = quizMedium === 'english' && q.language !== 'ml';
    return <ReportButton english={english} sent={reported[q.id]}
      onClick={() => {
        const ticket = Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join('');
        setReport({question:q, choices:q === visibleQuestion ? view?.options : q.options, subject:landId, round:levelId, number:levelData.questions.indexOf(q)+1,
          language:english?'en':'ml',ticket});
      }} />;
  }
  const reportDialog = report && <QuestionReport report={report} paused={screenPaused}
    onClose={()=>setReport(null)} onSent={(id,status)=>setReported(prev=>({...prev,[id]:status}))} />;

  if (practice) {
    const hint = learningNote(practiceQuestion, isEnglish);
    return <main ref={quizStart} className="energy-review" lang={isEnglish ? 'en' : 'ml'}><section className="energy-lesson">
      <header><h2>{recharging
        ? (isEnglish ? 'Recharge your energy' : 'ഊർജ്ജം വീണ്ടെടുക്കാം')
        : (isEnglish ? 'Practise once more' : 'ഒരിക്കൽക്കൂടി പരിശീലിക്കാം')}</h2>
        <EnergyMeter energy={energy} english={isEnglish} /></header>
      <p>{isEnglish ? 'Read the hint and try again. A correct answer restores one energy cell, up to five.' :
        'സൂചന വായിച്ച് വീണ്ടും ശ്രമിക്കൂ. ശരിയുത്തരം നൽകിയാൽ ഒരു യൂണിറ്റ് ഊർജ്ജം വീണ്ടെടുക്കാം. പരമാവധി അഞ്ച്.'}</p>
      {hint && <p className="study-note">{hint}</p>}
      <div className="study-question" inert={practiceResult ? '' : undefined}>
        <h3>{practiceQuestion.text || practiceQuestion.instruction || practiceQuestion.title}</h3>
        <ShapeDiagram question={practiceQuestion} english={isEnglish} />
        {flag(practiceQuestion)}
        <InteractiveQuestionRenderer key={practiceQuestion.id + ':' + practiceAttempt}
          question={view} isEnglish={isEnglish} selectedOption={practiceChoice}
          result={practiceResult} disabled={Boolean(practiceResult)} onAnswer={checkPractice} />
      </div>
      {practiceResult && (
        <AnswerFeedback avatar={avatar} english={isEnglish} question={practiceQuestion}
          result={practiceResult} energy={energy} practice reportButton={flag(practiceQuestion)} onContinue={continuePractice} />
      )}
      {reportDialog}
    </section></main>;
  }

  if (completed) {
    const nextLevel = levelNumber + 1;
    const hasNextLevel = !extra && !isDaily && nextLevel <= levelCount;

    return (
      <div lang={isEnglish ? 'en' : 'ml'} ref={quizStart} className="quest-finish">
        <QuestResult landId={landId} level={levelId} english={isEnglish} xp={totalXpGained + 50}
          count={levelData?.questions.length || 0} next={hasNextLevel ? nextLevel : null}
          onNext={handleGoToNextLevel} onBack={handleReturnNavigation} onReview={()=>setShowWorksheet(true)}/>
        {transition}
        {reportDialog}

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
                      <span>Orukkam</span>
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
                              <ShapeDiagram question={q} english={isEnglish} />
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
                            {flag(q)}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="border-t-2 border-slate-200 pt-4 text-center text-[10px] text-slate-400">
                    {isEnglish ? 'Generated on this device' : 'ഈ ഉപകരണത്തിൽ തയ്യാറാക്കിയത്'}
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
    <div lang={isEnglish ? 'en' : 'ml'} ref={quizStart} className="quiz-studio min-h-screen bg-slate-900 flex flex-col items-center relative overflow-hidden select-none">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 2px, transparent 2px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Top Bar with Energy Bolts */}
      <div inert={result ? '' : undefined} className="w-full p-4 flex justify-between items-center text-white z-10 relative max-w-2xl">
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
      <div inert={result ? '' : undefined} className="flex-1 w-full max-w-lg px-4 py-2 flex flex-col justify-center relative z-10">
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
          <ShapeDiagram question={currentQuestion} english={isEnglish} />
          {flag(currentQuestion)}
        </div>

        {/* Dynamic Multi-Format Interactive Question Engine */}
        <div className="w-full relative">
          <InteractiveQuestionRenderer
            isEnglish={isEnglish}
            key={currentQuestion.id + ':' + roundId}
            question={view}
            selectedOption={selectedOption}
            result={result}
            onAnswer={handleAnswerSubmit}
            disabled={Boolean(result)}
          />
        </div>
      </div>

      {reportDialog}
      {result && (
        <AnswerFeedback reportButton={flag(currentQuestion)} avatar={avatar} english={isEnglish} question={currentQuestion}
          result={result} xp={earnedXp} fast={fastAnswerBonus} energy={energy}
          onContinue={showExplanation ? continueAfterMiss : undefined} />
      )}
    </div>
  );
}
