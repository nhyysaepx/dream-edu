import { Fragment, useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight,
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Save, 
  Send, 
  Headphones, 
  Trophy, 
  ChevronDown,
  ChevronUp,
  FileText,
  Volume2,
  BookOpen,
  HelpCircle,
  Lightbulb,
  Clock,
  Layers,
  CheckSquare,
  Check
} from 'lucide-react';
import AudioPlayer from '../AudioPlayer';
import FormattedText from './FormattedText';
import { playCorrectSound, playWrongSound, triggerCelebration } from '../../utils/speechUtils';
import StudentRequiredModal from '../StudentRequiredModal';
import StudentBadge from '../StudentBadge';
import { getStoredStudent } from '../../utils/studentStorage';
import { submitHomeworkOrPracticeResult } from '../../services/submissionService';
import { getMaxChoices, parseSelectedOptions } from './ReadingHomeworkView';
import {
  computeExerciseContentVersion,
  validateAndLoadExerciseStorage,
  saveExerciseDraft,
  saveExerciseHistory,
} from '../../utils/exerciseStorage';

// Helper to normalize and check short-answer accuracy
function checkAnswer(userAnswer, acceptedList = []) {
  if (!userAnswer || !userAnswer.toString().trim()) return false;
  
  const stripHtml = (s) => (s || '').toString().replace(/<[^>]*>/g, '').trim();
  const list = (Array.isArray(acceptedList) ? acceptedList : (acceptedList ? [acceptedList] : [])).map(stripHtml);
  if (list.length === 0) return false;

  const rawUser = stripHtml(userAnswer).toLowerCase();

  // 1. Direct trimmed, case-insensitive match (handles single letters 'a', 'b', 'c', 'd' or exact matches)
  if (list.some(accepted => (accepted || '').toString().trim().toLowerCase() === rawUser)) {
    return true;
  }

  // 2. Order-insensitive comparison for multiple letter options (e.g. "B, C" vs "C, B", "B and C", "B C")
  const extractLetterTokens = (str) => {
    return (str || '')
      .toString()
      .toLowerCase()
      .replace(/\b(and|or)\b/g, ' ')
      .replace(/[^a-z0-9]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
  };

  const userTokens = extractLetterTokens(userAnswer);
  if (userTokens.length > 1 && userTokens.every(t => t.length === 1)) {
    const userSorted = [...userTokens].sort().join('');
    const matchMulti = list.some(accepted => {
      const acceptedTokens = extractLetterTokens(accepted);
      if (acceptedTokens.length === userTokens.length && acceptedTokens.every(t => t.length === 1)) {
        return [...acceptedTokens].sort().join('') === userSorted;
      }
      return false;
    });
    if (matchMulti) return true;
  }

  const clean = (str) => {
    let s = (str || '')
      .toString()
      .toLowerCase()
      .replace(/[‘'’"`]/g, '')
      .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    // Only strip standalone articles if the phrase contains other words
    // e.g. "a certificate" -> "certificate", but "a" remains "a"
    const withoutArticles = s.replace(/\b(a|an|the)\b/g, ' ').replace(/\s+/g, ' ').trim();
    if (withoutArticles.length > 0) {
      s = withoutArticles;
    }
    return s;
  };

  const userClean = clean(userAnswer);
  if (!userClean) return false;

  return list.some(accepted => {
    const acceptedClean = clean(accepted);
    if (userClean === acceptedClean) return true;
    const normalizeConnectors = (s) => s.replace(/\s+(and|to|or|of)\s+/g, ' ').replace(/\s+/g, ' ');
    if (normalizeConnectors(userClean) === normalizeConnectors(acceptedClean)) return true;
    return false;
  });
}

export default function ListeningHomeworkView({
  homework,
  mode = 'homework',
  parentPath = mode === 'practice' ? '/practice' : '/homework',
  parentLabel = mode === 'practice' ? 'Phòng Luyện tập' : 'Homework',
  storagePrefix = mode === 'practice' ? 'dream_practice_' : 'dream_hw_',
  historyKey = mode === 'practice' ? 'dream_practice_history' : 'dream_homework_history',
  liveConfig = null
}) {
  const isLive = Boolean(liveConfig);
  const homeworkId = homework?.id || 'intermediate-listening-6';
  const rawPassages = homework?.passages;
  const passages = useMemo(() => rawPassages || [], [rawPassages]);
  const contentVersion = useMemo(() => computeExerciseContentVersion(homework), [homework]);

  const [initialStorage] = useState(() =>
    isLive
      ? {
          contentVersion: computeExerciseContentVersion(homework),
          answers: liveConfig?.initialAnswers || {},
          isSubmitted: Boolean(liveConfig?.forceRevealed),
        }
      : validateAndLoadExerciseStorage({
          exercise: homework,
          storagePrefix,
          historyKey,
        })
  );

  const [activeTabId, setActiveTabId] = useState(passages[0]?.id || 'p1');
  const [evaluatedPassages, setEvaluatedPassages] = useState({});
  const [answers, setAnswers] = useState(() => initialStorage.answers);
  const hasDirtyDraftRef = useRef(false);

  const [isSubmitted, setIsSubmitted] = useState(() => initialStorage.isSubmitted);

  useEffect(() => {
    if (isLive || isSubmitted || !hasDirtyDraftRef.current) return;
    const timer = setTimeout(() => {
      saveExerciseDraft({
        storagePrefix,
        id: homeworkId,
        answers,
        contentVersion,
      });
    }, 800);
    return () => clearTimeout(timer);
  }, [answers, isLive, isSubmitted, storagePrefix, homeworkId, contentVersion]);

  const [showResultsModal, setShowResultsModal] = useState(false);
  const [saveToast, setSaveToast] = useState(false);
  const [expandedTranscripts, setExpandedTranscripts] = useState({});

  // Student tracking state (Required for Homework)
  const [student, setStudent] = useState(() => getStoredStudent());
  const [showStudentModal, setShowStudentModal] = useState(() => !isLive);
  const [submissionStatus, setSubmissionStatus] = useState(null); // 'submitting' | 'success' | 'error'
  const startTimeRef = useRef(Date.now());

  // Auto show student info modal on mount (disabled in Live Room)
  useEffect(() => {
    if (isLive) return;
    const currentStudent = getStoredStudent();
    setStudent(currentStudent);
    setShowStudentModal(true);
  }, [isLive]);

  // Flatten all questions
  const allQuestions = useMemo(() => {
    const list = [];
    passages.forEach(p => {
      (p.questions || []).forEach(q => {
        list.push({ ...q, passageId: p.id, passageTitle: p.shortTitle || p.title });
      });
    });
    return list;
  }, [passages]);

  const totalQuestions = allQuestions.length || homework?.totalQuestions || 25;

  const notifyAnswerChange = useCallback((qId, val) => {
    if (!liveConfig?.onAnswerChange) return;
    const qObj = allQuestions.find((item) => item.id === qId);
    liveConfig.onAnswerChange(qObj?.number ?? qId, qId, val);
  }, [liveConfig, allQuestions]);

  // Handle text input change
  const handleInputChange = (fieldId, val) => {
    if (isSubmitted || (!isLive && evaluatedPassages[activeTabId])) return;
    hasDirtyDraftRef.current = true;
    setAnswers(prev => ({
      ...prev,
      [fieldId]: val
    }));
    notifyAnswerChange(fieldId, val);
  };

  // Handle multiple-choice selection
  const handleSelectChoice = (q, letter) => {
    if (isSubmitted || (!isLive && evaluatedPassages[q.passageId || activeTabId])) return;
    hasDirtyDraftRef.current = true;
    const maxChoices = getMaxChoices(q);
    const userVal = answers[q.id] || '';
    const selectedLetters = parseSelectedOptions(userVal, q.options);
    const normLetter = letter.toUpperCase();
    const isAlreadySelected = selectedLetters.includes(normLetter);

    if (maxChoices <= 1) {
      const nextVal = isAlreadySelected ? '' : letter;
      setAnswers(prev => ({
        ...prev,
        [q.id]: nextVal
      }));
      notifyAnswerChange(q.id, nextVal);
    } else {
      let nextSelected;
      if (isAlreadySelected) {
        nextSelected = selectedLetters.filter(l => l !== normLetter);
      } else {
        if (selectedLetters.length < maxChoices) {
          nextSelected = [...selectedLetters, normLetter];
        } else {
          nextSelected = [...selectedLetters.slice(1), normLetter];
        }
      }
      nextSelected.sort((a, b) => a.localeCompare(b));
      const nextJoined = nextSelected.join(', ');
      setAnswers(prev => ({
        ...prev,
        [q.id]: nextJoined
      }));
      notifyAnswerChange(q.id, nextJoined);
    }
  };

  // Check correctness of a question
  const isQuestionCorrect = useCallback((q) => {
    const userAns = answers[q.id];
    return checkAnswer(userAns, q.acceptedAnswers || []);
  }, [answers]);

  // Score calculation
  const score = useMemo(() => {
    let s = 0;
    allQuestions.forEach(q => {
      if (isQuestionCorrect(q)) s++;
    });
    return s;
  }, [allQuestions, isQuestionCorrect]);

  const answeredCount = useMemo(() => {
    return allQuestions.filter(q => answers[q.id] && answers[q.id].toString().trim() !== '').length;
  }, [allQuestions, answers]);

  // Save draft
  const handleSaveDraft = () => {
    saveExerciseDraft({
      storagePrefix,
      id: homeworkId,
      answers,
      contentVersion,
    });
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  };

  // Submit test
  const handleSubmit = useCallback((skipConfirm = false) => {
    if (isSubmitted) return;
    const durationSeconds = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));

    if (isLive && liveConfig?.onLiveSubmit) {
      const unanswered = totalQuestions - answeredCount;
      if (!skipConfirm && unanswered > 0) {
        const confirmSubmit = window.confirm(`Bạn còn ${unanswered} câu chưa làm. Bạn có chắc chắn muốn nộp bài không?`);
        if (!confirmSubmit) return;
      }
      setIsSubmitted(true);
      liveConfig.onLiveSubmit(answers, durationSeconds);
      return;
    }

    // Check mandatory student info
    if (!student.name || !student.className) {
      setShowStudentModal(true);
      return;
    }

    const unanswered = totalQuestions - answeredCount;
    if (!skipConfirm && unanswered > 0) {
      const confirmSubmit = window.confirm(`Bạn còn ${unanswered} câu chưa làm. Bạn có chắc chắn muốn nộp bài không?`);
      if (!confirmSubmit) return;
    }

    setIsSubmitted(true);
    setShowResultsModal(true);

    saveExerciseHistory({
      historyKey,
      storagePrefix,
      id: homeworkId,
      entry: {
        score,
        total: totalQuestions,
        completedAt: new Date().toISOString()
      },
      contentVersion,
    });
    saveExerciseDraft({
      storagePrefix,
      id: homeworkId,
      answers,
      contentVersion,
    });

    // Automatically send tracking data to Google Apps Script & Teacher Email
    try {
      const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
      const wrongItems = allQuestions
        .filter(q => !isQuestionCorrect(q))
        .map(q => {
          const userVal = (answers[q.id] || '').toString().trim() || '(Bỏ trống)';
          const correctVal = Array.isArray(q.acceptedAnswers) 
            ? q.acceptedAnswers.join('/') 
            : (q.acceptedAnswers || '');
          const qNum = q.questionNumber || q.number || q.id;
          return `Câu ${qNum}: Chọn "${userVal}" [Đúng: "${correctVal}"]`;
        });

      setSubmissionStatus('submitting');
      submitHomeworkOrPracticeResult({
        studentName: student.name,
        className: student.className,
        moduleId: homeworkId,
        testTitle: homework.title || (mode === 'practice' ? 'Bài luyện tập Listening' : 'Bài tập Listening về nhà'),
        score: score,
        total: totalQuestions,
        percentage: percentage,
        duration: durationSeconds,
        wrongAnswers: wrongItems,
        answersPayload: answers,
        type: mode === 'practice' ? 'Practice' : 'Homework'
      }).then(() => {
        setSubmissionStatus('success');
      }).catch((err) => {
        console.error('Submission error:', err);
        setSubmissionStatus('error');
      });
    } catch (err) {
      console.error('Tracking submission failure:', err);
    }

    if (score >= Math.round(totalQuestions * 0.7)) {
      playCorrectSound();
      triggerCelebration();
    } else {
      playWrongSound();
    }
  }, [isSubmitted, isLive, liveConfig, totalQuestions, answeredCount, answers, student, historyKey, storagePrefix, homeworkId, score, allQuestions, isQuestionCorrect, homework.title, mode, contentVersion]);

  const lastForceTickRef = useRef(liveConfig?.forceSubmitTick || 0);
  useEffect(() => {
    const tick = liveConfig?.forceSubmitTick || 0;
    if (isLive && tick > lastForceTickRef.current && !isSubmitted) {
      lastForceTickRef.current = tick;
      queueMicrotask(() => handleSubmit(true));
    }
  }, [isLive, liveConfig?.forceSubmitTick, isSubmitted, handleSubmit]);

  // Retake
  const handleRetake = () => {
    if (!window.confirm('Bạn có chắc muốn làm lại từ đầu? Bài làm hiện tại sẽ được đặt lại.')) return;
    hasDirtyDraftRef.current = false;
    setIsSubmitted(false);
    setShowResultsModal(false);
    setSubmissionStatus(null);
    setEvaluatedPassages({});
    startTimeRef.current = Date.now();
    setAnswers({});
    try {
      localStorage.removeItem(`${storagePrefix}${homeworkId}_draft`);
      const history = JSON.parse(localStorage.getItem(historyKey) || '{}');
      delete history[homeworkId];
      localStorage.setItem(historyKey, JSON.stringify(history));
    } catch (e) {
      console.error(e);
    }
  };

  // Modular grading per exercise
  const handleGradeCurrentPassage = (passageId) => {
    const passage = passages.find(p => p.id === passageId);
    if (!passage) return;
    const passageQuestions = passage.questions || [];
    const correctCount = passageQuestions.filter(q => isQuestionCorrect(q)).length;
    const pct = passageQuestions.length > 0 ? (correctCount / passageQuestions.length) : 0;
    if (pct >= 0.7) {
      playCorrectSound();
    } else {
      playWrongSound();
    }
    saveExerciseDraft({
      storagePrefix,
      id: homeworkId,
      answers,
      contentVersion,
    });
    setEvaluatedPassages(prev => ({
      ...prev,
      [passageId]: true
    }));
  };

  const handleResetCurrentPassage = (passageId) => {
    const passage = passages.find(p => p.id === passageId);
    if (!passage) return;
    const qIds = (passage.questions || []).map(q => q.id);
    setAnswers(prev => {
      const next = { ...prev };
      qIds.forEach(id => delete next[id]);
      saveExerciseDraft({
        storagePrefix,
        id: homeworkId,
        answers: next,
        contentVersion,
      });
      return next;
    });
    setEvaluatedPassages(prev => {
      const next = { ...prev };
      delete next[passageId];
      return next;
    });
  };

  const activePassage = passages.find(p => p.id === activeTabId) || passages[0];
  const currentPassageIndex = passages.findIndex(p => p.id === activeTabId);
  const prevPassage = currentPassageIndex > 0 ? passages[currentPassageIndex - 1] : null;
  const nextPassage = currentPassageIndex < passages.length - 1 ? passages[currentPassageIndex + 1] : null;

  const passageGroups = useMemo(() => {
    if (!passages.some(p => p.group)) return [];
    const groups = [];
    const byName = new Map();
    passages.forEach(p => {
      const gName = p.group || 'Chung';
      if (!byName.has(gName)) {
        const entry = { name: gName, passages: [] };
        byName.set(gName, entry);
        groups.push(entry);
      }
      byName.get(gName).passages.push(p);
    });
    return groups;
  }, [passages]);

  const bottomPassages =
    passageGroups.length > 0 && activePassage?.group
      ? passages.filter(p => p.group === activePassage.group)
      : passages;

  const scrollToQuestion = (questionId, passageId) => {
    if (passageId && passageId !== activeTabId) {
      setActiveTabId(passageId);
    }
    setTimeout(() => {
      const el = document.getElementById(`q-${questionId}`);
      if (el) {
        const yOffset = -120;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }, 120);
  };

  return (
    <div className={`${liveConfig?.hideChrome ? 'pt-3 pb-28' : 'pt-20 pb-36'} bg-[#f8fafc] min-h-screen text-left text-gray-900 font-sans`}>
      
      {/* Toast notification */}
      {saveToast && (
        <div className="fixed top-20 right-6 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 text-sm font-semibold animate-in fade-in slide-in-from-top-3">
          <CheckCircle2 size={18} />
          <span>Đã lưu bài làm nháp thành công!</span>
        </div>
      )}

      {/* Top Header Bar */}
      {!liveConfig?.hideChrome && (
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link 
              to={parentPath} 
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors"
              title="Quay lại danh sách bài tập"
            >
              <ArrowLeft size={18} />
            </Link>
            <div>
              <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                <Link to={parentPath} className="hover:text-primary transition-colors">{parentLabel}</Link>
                <span>/</span>
                <span className="text-gray-700 font-semibold">{homework.level || 'IELTS Intermediate'}</span>
                <span>/</span>
                <span className="text-blue-600 font-semibold">{homework.session || 'Buổi 6'}</span>
              </div>
              <h1 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight truncate max-w-md sm:max-w-xl">
                {homework.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <StudentBadge
              student={student}
              onEdit={() => setShowStudentModal(true)}
            />

            {homework.vocabId && (
              <Link
                to={`/vocab/${homework.vocabId}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold border border-amber-300 transition-colors shadow-2xs"
                title="Mở bộ từ vựng trọng tâm bài học"
              >
                <BookOpen size={14} className="text-amber-700" />
                <span className="hidden sm:inline">{homework.vocabLabel || 'Học từ vựng'}</span>
                <span className="sm:hidden">Từ vựng</span>
              </Link>
            )}

            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-lg border border-gray-200 text-xs text-gray-600">
              <Clock size={14} className="text-gray-500" />
              <span>{homework.duration || '35 - 45 phút'}</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg border border-blue-200 text-xs font-bold">
              <Headphones size={14} className="text-blue-600" />
              <span>Đã làm: {answeredCount}/{totalQuestions}</span>
            </div>

            {!isSubmitted ? (
              <>
                <button
                  onClick={handleSaveDraft}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition-colors"
                >
                  <Save size={14} />
                  <span className="hidden sm:inline">Lưu nháp</span>
                </button>
                <button
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs hover:shadow-md transition-all active:scale-95"
                >
                  <Send size={14} />
                  <span>Nộp bài</span>
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowResultsModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors"
                >
                  <Trophy size={14} />
                  <span>Kết quả ({score}/{totalQuestions})</span>
                </button>
                <button
                  onClick={handleRetake}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition-colors"
                >
                  <RotateCcw size={14} />
                  <span className="hidden sm:inline">Làm lại</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      )}

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
        
        {/* Homework Description Banner */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-2xl p-5 sm:p-6 text-white shadow-lg mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-md bg-blue-500/30 text-blue-200 text-xs font-bold tracking-wide uppercase border border-blue-400/20">
                  {homework.session || 'Buổi 6'}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/30 text-emerald-200 text-xs font-semibold border border-emerald-400/20">
                  {homework.level || 'IELTS Intermediate'}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-purple-500/30 text-purple-200 text-xs font-semibold border border-purple-400/20">
                  {homework?.audioTracksCount ?? passages.filter(p => p.audioSrc || p.hasAudio).length} Audio Track{(homework?.audioTracksCount ?? passages.length) > 1 ? 's' : ''} • {totalQuestions} Questions
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white mb-1.5">
                {homework.title}
              </h2>
              <p className="text-blue-100/90 text-sm leading-relaxed max-w-3xl">
                {homework.description}
              </p>
            </div>

            {isSubmitted && (
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 text-center shrink-0">
                <div className="text-xs uppercase tracking-wider text-blue-200 font-bold mb-0.5">Điểm tổng kết</div>
                <div className="text-3xl font-black text-white">
                  {score} <span className="text-lg font-medium text-blue-200">/ {totalQuestions}</span>
                </div>
                <div className="text-xs text-emerald-300 font-semibold mt-1">
                  Đạt {Math.round((score / totalQuestions) * 100)}%
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Unit & Exercise Navigator (when organized into Units / >4 parts) */}
        {(passageGroups.length > 0 || passages.length > 4) && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-4 mb-6 space-y-3">
            {passageGroups.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-gray-100">
                {passageGroups.map(group => {
                  const isActiveGroup = activePassage?.group === group.name;
                  const gQuestions = group.passages.flatMap(p => p.questions || []);
                  const gAnswered = gQuestions.filter(q => answers[q.id] && answers[q.id].toString().trim() !== '').length;
                  return (
                    <button
                      key={group.name}
                      type="button"
                      onClick={() => {
                        if (!isActiveGroup && group.passages[0]) {
                          setActiveTabId(group.passages[0].id);
                        }
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 border ${
                        isActiveGroup
                          ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      <span>{group.name}</span>
                      <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                        isActiveGroup ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
                      }`}>
                        {group.passages.length} bài • {gAnswered}/{gQuestions.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {(passageGroups.length > 0 && activePassage?.group
                ? passages.filter(p => p.group === activePassage.group)
                : passages
              ).map((p) => {
                const isActive = activeTabId === p.id;
                const pQs = p.questions || [];
                const pAns = pQs.filter(q => answers[q.id] && answers[q.id].toString().trim() !== '').length;
                const pGraded = isSubmitted || !!evaluatedPassages[p.id];
                const pCorr = pGraded ? pQs.filter(q => isQuestionCorrect(q)).length : 0;
                const hasAudio = Boolean(p.audioSrc || p.hasAudio);

                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveTabId(p.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-blue-50 text-blue-800 border-blue-500 ring-2 ring-blue-500/15'
                        : pGraded
                          ? 'bg-emerald-50/70 text-emerald-800 border-emerald-200 hover:bg-emerald-50'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {hasAudio ? (
                      <Headphones size={12} className={isActive ? 'text-blue-600' : 'text-gray-500'} />
                    ) : (
                      <BookOpen size={12} className={isActive ? 'text-blue-600' : 'text-gray-500'} />
                    )}
                    <span>{p.tabLabel || p.shortTitle || p.title}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-extrabold ${
                      pGraded
                        ? (pCorr === pQs.length ? 'bg-emerald-200 text-emerald-900' : 'bg-amber-200 text-amber-900')
                        : (pAns === pQs.length && pQs.length > 0 ? 'bg-blue-200 text-blue-900' : 'bg-gray-200/80 text-gray-600')
                    }`}>
                      {pGraded ? `${pCorr}/${pQs.length}` : `${pAns}/${pQs.length}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Active Part Content */}
        {activePassage && (
          <div className="space-y-6">
            
            {/* Audio Player / Section Header Card for Active Part */}
            {activePassage.audioSrc ? (
              <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Volume2 size={20} className="text-blue-600" />
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg">
                      {activePassage.trackLabel || 'Audio Track'} • {activePassage.title}
                    </h3>
                  </div>
                  {(!isLive || liveConfig?.showAnswerOverride) && activePassage.transcript && (
                    <button
                      onClick={() => setExpandedTranscripts(prev => ({ ...prev, [activePassage.id]: !prev[activePassage.id] }))}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
                    >
                      <FileText size={14} />
                      <span>{expandedTranscripts[activePassage.id] ? 'Ẩn Tapescript' : 'Xem Tapescript'}</span>
                      {expandedTranscripts[activePassage.id] ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  )}
                </div>

                <AudioPlayer 
                  src={activePassage.audioSrc} 
                  title={`${activePassage.trackLabel || 'Track'}: ${activePassage.title}`}
                  syncCommand={liveConfig?.audioSyncCommand}
                />

                {/* Collapsible Tapescript */}
                {expandedTranscripts[activePassage.id] && (
                  <div className="mt-4 p-4 rounded-xl bg-slate-900 text-slate-100 text-sm leading-relaxed font-mono whitespace-pre-wrap border border-slate-700 max-h-96 overflow-y-auto animate-in fade-in duration-200">
                    <div className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2 pb-1 border-b border-slate-800 flex items-center justify-between">
                      <span>AUDIO TAPESCRIPT • {activePassage.trackLabel}</span>
                      <span className="text-slate-500">Dream Education</span>
                    </div>
                    {activePassage.transcript}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2.5">
                    {activePassage.hasAudio ? (
                      <Volume2 size={20} className="text-blue-600 shrink-0" />
                    ) : (
                      <BookOpen size={20} className="text-indigo-600 shrink-0" />
                    )}
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg">
                      {activePassage.trackLabel ? `${activePassage.trackLabel} • ` : ''}{activePassage.title}
                    </h3>
                  </div>
                  {(!isLive || liveConfig?.showAnswerOverride) && activePassage.transcript && (
                    <button
                      onClick={() => setExpandedTranscripts(prev => ({ ...prev, [activePassage.id]: !prev[activePassage.id] }))}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
                    >
                      <FileText size={14} />
                      <span>{expandedTranscripts[activePassage.id] ? 'Ẩn Tapescript' : 'Xem Tapescript'}</span>
                      {expandedTranscripts[activePassage.id] ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  )}
                </div>

                {expandedTranscripts[activePassage.id] && activePassage.transcript && (
                  <div className="mt-4 p-4 rounded-xl bg-slate-900 text-slate-100 text-sm leading-relaxed font-mono whitespace-pre-wrap border border-slate-700 max-h-96 overflow-y-auto animate-in fade-in duration-200">
                    <div className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2 pb-1 border-b border-slate-800 flex items-center justify-between">
                      <span>AUDIO TAPESCRIPT • {activePassage.trackLabel || activePassage.shortTitle}</span>
                      <span className="text-slate-500">Dream Education</span>
                    </div>
                    {activePassage.transcript}
                  </div>
                )}
              </div>
            )}

            {/* PART RENDERER: Signposting Table or General Listening Questions */}
            {activePassage.tableRows && activePassage.tableRows.length > 0 ? (
              <div className="space-y-6">
                
                {/* TIP 16 Banner */}
                {activePassage.tip && (
                  <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-xl p-4 text-amber-900 text-sm shadow-2xs">
                    <div className="flex items-start gap-3">
                      <Lightbulb size={20} className="text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-amber-950 mb-0.5">IELTS Exam Tip 16</div>
                        <p className="leading-relaxed">{activePassage.tip.replace('TIP 16: ', '')}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Word Box & Functions Guide */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  
                  {/* Word Box */}
                  <div className="lg:col-span-7 bg-white rounded-xl p-4 border border-gray-200 shadow-xs">
                    <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 flex items-center gap-1.5">
                      <HelpCircle size={14} className="text-blue-600" />
                      <span>Word Box (Chọn từ điền vào cột Signposting word/expression)</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activePassage.wordBox?.map((word, wIdx) => {
                        const isExample = word === 'to begin with';
                        return (
                          <span 
                            key={wIdx}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                              isExample 
                                ? 'bg-gray-100 text-gray-400 border-gray-200 line-through' 
                                : 'bg-blue-50/80 text-blue-800 border-blue-200 hover:bg-blue-100 transition-colors'
                            }`}
                          >
                            {word}
                            {isExample && <span className="ml-1 text-[10px] text-gray-500">(Ví dụ)</span>}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* Function Guide */}
                  <div className="lg:col-span-5 bg-white rounded-xl p-4 border border-gray-200 shadow-xs">
                    <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 flex items-center gap-1.5">
                      <Layers size={14} className="text-purple-600" />
                      <span>Ký hiệu chức năng (Function)</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {activePassage.functions?.map((f, fIdx) => (
                        <div key={fIdx} className="p-2 rounded-lg bg-gray-50 border border-gray-200 text-xs">
                          <span className="font-extrabold text-purple-700 bg-purple-100 px-1.5 py-0.5 rounded text-[11px] mr-1.5">
                            {f.code}
                          </span>
                          <span className="font-bold text-gray-800">{f.name}</span>
                          <div className="text-[11px] text-gray-500 truncate mt-0.5" title={f.desc}>
                            {f.desc}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Signposting Interactive Table */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
                  <div className="p-4 bg-gray-50 border-b border-gray-200">
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base">
                      Bảng câu hỏi: Signposting Words & Functions (Câu 1 – 20)
                    </h4>
                    <p className="text-xs text-gray-600 mt-0.5">
                      Nghe Audio Track 56 và điền từ nối tương ứng từ Word Box, sau đó ghi ký hiệu chức năng (SE, C, AD, SU, T hoặc AT).
                    </p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-gray-100/70 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-600 font-bold">
                          <th className="py-3 px-3 w-12 text-center">#</th>
                          <th className="py-3 px-4">Signposting word / expression (Câu số lẻ)</th>
                          <th className="py-3 px-4 w-48 sm:w-56">Function (Câu số chẵn)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        
                        {/* Example Row */}
                        {activePassage.tableExample && (
                          <tr className="bg-blue-50/40">
                            <td className="py-3 px-3 text-center font-bold text-gray-400 text-xs">Ex</td>
                            <td className="py-3 px-4 text-gray-800">
                              <span className="font-bold text-blue-900 underline decoration-blue-400 decoration-2">
                                {activePassage.tableExample.expression}
                              </span>
                              , let's look at the environmental concerns.
                            </td>
                            <td className="py-3 px-4">
                              <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-blue-100 text-blue-800 font-bold text-xs border border-blue-200">
                                {activePassage.tableExample.functionLabel}
                              </span>
                            </td>
                          </tr>
                        )}

                        {/* Interactive Rows 1 to 10 */}
                        {activePassage.tableRows?.map((row) => {
                          const wordQ = activePassage.questions?.find(q => q.id === row.wordQuestionId);
                          const funcQ = activePassage.questions?.find(q => q.id === row.funcQuestionId);

                          const wordVal = answers[row.wordQuestionId] || '';
                          const funcVal = answers[row.funcQuestionId] || '';

                          const wordCorrect = wordQ && isSubmitted && isQuestionCorrect(wordQ);
                          const funcCorrect = funcQ && isSubmitted && isQuestionCorrect(funcQ);

                          return (
                            <tr key={row.rowNumber} className="hover:bg-gray-50/60 transition-colors">
                              <td className="py-3 px-3 text-center font-bold text-gray-600 text-xs align-top pt-4">
                                {row.rowNumber}
                              </td>

                              {/* Word Column */}
                              <td className="py-3 px-4 align-top">
                                <div className="flex flex-wrap items-center gap-1.5 text-gray-800 text-sm leading-relaxed">
                                  <span className="text-xs font-bold text-blue-600 shrink-0">
                                    ({wordQ?.number || (row.rowNumber * 2 - 1)})
                                  </span>
                                  {row.sentenceBefore && <span>{row.sentenceBefore}</span>}
                                  
                                  <div className="inline-block relative">
                                    <input
                                      type="text"
                                      disabled={isSubmitted}
                                      value={wordVal}
                                      onChange={(e) => handleInputChange(row.wordQuestionId, e.target.value)}
                                      placeholder={wordQ?.placeholder || 'Điền từ nối...'}
                                      className={`px-3 py-1.5 rounded-lg border text-sm font-semibold transition-all w-36 sm:w-44 focus:outline-none focus:ring-2 ${
                                        isSubmitted 
                                          ? (wordCorrect 
                                              ? 'bg-emerald-50 border-emerald-400 text-emerald-900 ring-emerald-300' 
                                              : 'bg-rose-50 border-rose-400 text-rose-900 ring-rose-300')
                                          : 'bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-100 text-gray-900'
                                      }`}
                                    />
                                    {isSubmitted && (
                                      <span className="absolute right-2 top-2">
                                        {wordCorrect ? (
                                          <CheckCircle2 size={16} className="text-emerald-600" />
                                        ) : (
                                          <XCircle size={16} className="text-rose-600" />
                                        )}
                                      </span>
                                    )}
                                  </div>

                                  {row.sentenceAfter && <span>{row.sentenceAfter}</span>}
                                </div>

                                {/* Answer feedback & explanation if submitted */}
                                {isSubmitted && wordQ && (
                                  <div className="mt-2.5 p-3 rounded-xl bg-gray-50 border border-gray-200 text-xs space-y-1.5">
                                    <div className="flex items-center gap-2">
                                      <span className="font-bold text-gray-700">Đáp án chuẩn:</span>
                                      <span className="font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                                        {wordQ.primaryAnswer}
                                      </span>
                                    </div>
                                    <div className="text-gray-600">
                                      <strong className="text-gray-800">Manh mối bài nghe:</strong> "{wordQ.evidence}"
                                    </div>
                                    <div className="text-gray-700">
                                      <strong className="text-gray-800">Giải thích:</strong> {wordQ.explanation}
                                    </div>
                                  </div>
                                )}
                              </td>

                              {/* Function Column */}
                              <td className="py-3 px-4 align-top">
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-bold text-purple-600 shrink-0">
                                    ({funcQ?.number || (row.rowNumber * 2)})
                                  </span>
                                  <div className="relative w-full">
                                    <input
                                      type="text"
                                      disabled={isSubmitted}
                                      value={funcVal}
                                      onChange={(e) => handleInputChange(row.funcQuestionId, e.target.value)}
                                      placeholder={funcQ?.placeholder || 'SE, C, AD...'}
                                      className={`w-full px-3 py-1.5 rounded-lg border text-sm font-bold uppercase transition-all focus:outline-none focus:ring-2 ${
                                        isSubmitted 
                                          ? (funcCorrect 
                                              ? 'bg-emerald-50 border-emerald-400 text-emerald-900 ring-emerald-300' 
                                              : 'bg-rose-50 border-rose-400 text-rose-900 ring-rose-300')
                                          : 'bg-white border-gray-300 focus:border-purple-500 focus:ring-purple-100 text-gray-900'
                                      }`}
                                    />
                                    {isSubmitted && (
                                      <span className="absolute right-2 top-2">
                                        {funcCorrect ? (
                                          <CheckCircle2 size={16} className="text-emerald-600" />
                                        ) : (
                                          <XCircle size={16} className="text-rose-600" />
                                        )}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                {isSubmitted && funcQ && (
                                  <div className="mt-2.5 p-2.5 rounded-xl bg-purple-50/60 border border-purple-200 text-xs">
                                    <div className="flex items-center gap-1.5 mb-1">
                                      <span className="font-bold text-purple-900">Đáp án:</span>
                                      <span className="font-extrabold text-purple-800 bg-purple-200 px-1.5 py-0.5 rounded">
                                        {funcQ.primaryAnswer}
                                      </span>
                                    </div>
                                    <div className="text-purple-950 text-[11px] leading-relaxed">
                                      {funcQ.explanation}
                                    </div>
                                  </div>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Next Part Button at bottom of Part 1 */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-white rounded-2xl border border-gray-200 shadow-xs">
                  <div className="text-xs text-gray-500 font-medium">
                    Đã hoàn thành Bài 1? Nhấn nút bên cạnh để chuyển sang phần tiếp theo.
                  </div>
                  {nextPassage && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTabId(nextPassage.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer group shrink-0"
                    >
                      <span>Sang {nextPassage.shortTitle || 'Bài tiếp theo'}</span>
                      <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  )}
                </div>

              </div>
            ) : (
              /* GENERAL LISTENING QUESTIONS RENDERER (Supports short-answer, fill-in-the-blank, multiple choice) */
              <div className="space-y-6">
                
                {/* Instruction & Word Limit Banner */}
                {(activePassage.instruction || activePassage.prompt) && (
                  <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-xl p-4 text-blue-950 text-sm shadow-2xs">
                    <div className="font-bold text-blue-900 mb-0.5">Hướng dẫn làm bài:</div>
                    <p className="leading-relaxed">{activePassage.instruction || activePassage.prompt}</p>
                    {activePassage.wordLimit && (
                      <div className="mt-2.5 inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-100/80 text-blue-900 text-xs font-bold border border-blue-200">
                        <span>Quy chuẩn giới hạn từ:</span>
                        <span className="font-mono text-blue-950 font-black">{activePassage.wordLimit}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Tip / Information Box */}
                {activePassage.tip && (
                  <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-xl p-4 text-amber-950 text-sm shadow-2xs">
                    <div className="flex items-start gap-3">
                      <Lightbulb size={18} className="text-amber-600 shrink-0 mt-0.5" />
                      <div className="leading-relaxed whitespace-pre-line">{activePassage.tip}</div>
                    </div>
                  </div>
                )}

                {/* Example Box */}
                {activePassage.example && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-800 text-sm shadow-2xs">
                    <span className="font-bold text-slate-900 mr-2">Ví dụ mẫu (Example):</span>
                    <span className="italic">{activePassage.example}</span>
                  </div>
                )}

                {/* Word Box (for Vocabulary matching / fill-in-the-blank) */}
                {activePassage.wordBox && activePassage.wordBox.length > 0 && (() => {
                  const usedWords = new Set(
                    (activePassage.questions || [])
                      .map(q => (answers[q.id] || '').toString().trim().toLowerCase())
                      .filter(Boolean)
                  );
                  return (
                    <div className="p-4 sm:p-5 rounded-2xl bg-cyan-50/70 border border-cyan-200/80 shadow-xs">
                      <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                        <div className="flex items-center gap-2 text-xs font-black text-cyan-900 uppercase tracking-wide">
                          <HelpCircle size={15} className="text-cyan-600" />
                          <span>Hộp từ vựng lựa chọn (Word Box)</span>
                        </div>
                        {activePassage.wordBoxNote && (
                          <span className="text-[11px] font-semibold text-cyan-800 bg-white/80 px-2.5 py-0.5 rounded-full border border-cyan-200">
                            {activePassage.wordBoxNote}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activePassage.wordBox.map((word, wIdx) => {
                          const isUsed = usedWords.has(word.toLowerCase());
                          return (
                            <span
                              key={wIdx}
                              className={`px-3.5 py-1.5 rounded-xl font-bold text-xs sm:text-sm border shadow-2xs select-all transition-all ${
                                isUsed
                                  ? 'bg-cyan-100/70 text-cyan-700 border-cyan-300 line-through opacity-70'
                                  : 'bg-white text-cyan-950 border-cyan-200/90 hover:bg-cyan-100/50'
                              }`}
                            >
                              {word}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}

                {/* Questions List */}
                <div className="space-y-4">
                  {activePassage.questions?.map((q) => {
                    const isChoice = q.options && q.options.length > 0;
                    const userVal = answers[q.id] || '';
                    const isPassageGraded = isSubmitted || !!evaluatedPassages[activePassage.id];
                    const correct = isPassageGraded && isQuestionCorrect(q);
                    const gridClass =
                      q.optionsLayout === 'grid-4'
                        ? 'grid grid-cols-2 sm:grid-cols-4 gap-2.5'
                        : q.optionsLayout === 'grid-2'
                          ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5'
                          : 'grid grid-cols-1 gap-2.5';

                    return (
                      <Fragment key={q.id}>
                        {(q.groupHeader || q.groupAudioSrc || q.groupContext) && (
                          <div className="bg-gradient-to-br from-slate-50 to-blue-50/40 rounded-2xl p-4 sm:p-5 border border-blue-200/80 shadow-xs space-y-3 mt-2">
                            {q.groupHeader && (
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="font-extrabold text-blue-950 text-sm sm:text-base flex items-center gap-2">
                                  {q.groupAudioSrc && <Volume2 size={17} className="text-blue-600 shrink-0" />}
                                  <span>{q.groupHeader}</span>
                                </h4>
                                {q.groupAudioLabel && (
                                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                                    {q.groupAudioLabel}
                                  </span>
                                )}
                              </div>
                            )}
                            {q.groupAudioSrc && (
                              <AudioPlayer
                                src={q.groupAudioSrc}
                                title={q.groupAudioLabel ? `${q.groupAudioLabel}: ${q.groupHeader || ''}` : (q.groupHeader || 'Audio Track')}
                                syncCommand={liveConfig?.audioSyncCommand}
                              />
                            )}
                            {q.groupContext && (
                              <div className="p-3.5 rounded-xl bg-white border border-gray-200 text-xs sm:text-sm text-gray-800 leading-relaxed font-medium whitespace-pre-line">
                                {q.groupContext}
                              </div>
                            )}
                          </div>
                        )}

                      <div 
                        id={`q-${q.id}`}
                        className={`bg-white rounded-2xl p-5 sm:p-6 border transition-all scroll-mt-28 ${
                          isPassageGraded 
                            ? (correct 
                                ? 'border-emerald-300 bg-emerald-50/20 shadow-xs' 
                                : 'border-rose-300 bg-rose-50/20 shadow-xs')
                            : 'border-gray-200 shadow-xs hover:border-gray-300'
                        }`}
                      >
                        {/* Question Title */}
                        <div className="flex items-start justify-between gap-3 mb-4">
                          <div className="flex items-center gap-2.5">
                            <span className="w-7 h-7 rounded-full bg-blue-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                              {q.number}
                            </span>
                            <h4 className="font-bold text-gray-900 text-base leading-snug">
                              <FormattedText text={q.question} />
                            </h4>
                          </div>

                          {isPassageGraded && (
                            <div>
                              {correct ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300">
                                  <CheckCircle2 size={14} /> Chính xác
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold border border-rose-300">
                                  <XCircle size={14} /> Chưa đúng
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Options for Multiple Choice */}
                        {isChoice ? (() => {
                          const maxChoices = getMaxChoices(q);
                          const selectedLetters = parseSelectedOptions(userVal, q.options);

                          const correctLetters = new Set();
                          if (isPassageGraded) {
                            const validOptions = [
                              ...(Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers : (q.acceptedAnswers ? [q.acceptedAnswers] : [])),
                              q.primaryAnswer,
                              q.answer
                            ].filter(Boolean);
                            validOptions.forEach(item => {
                              const str = item.toString().trim().toUpperCase();
                              const tokens = str.split(/[^A-Z0-9]+/).filter(t => t.length === 1);
                              tokens.forEach(t => correctLetters.add(t));
                            });
                          }

                          return (
                            <div className="space-y-2">
                              {maxChoices > 1 && (
                                <div className="flex items-center justify-between text-xs px-1 text-gray-500 mb-1">
                                  <span className="font-bold text-blue-700 flex items-center gap-1.5">
                                    <CheckSquare size={14} className="text-blue-600" />
                                    <span>Chọn {maxChoices} đáp án</span>
                                  </span>
                                  <span className={`font-mono text-xs font-black px-2 py-0.5 rounded-md border ${
                                    selectedLetters.length === maxChoices 
                                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300' 
                                      : selectedLetters.length > 0 
                                        ? 'bg-blue-50 text-blue-700 border-blue-200' 
                                        : 'bg-gray-100 text-gray-600 border-gray-200'
                                  }`}>
                                    Đã chọn: {selectedLetters.length} / {maxChoices}
                                  </span>
                                </div>
                              )}

                              <div className={gridClass}>
                                {q.options?.map((opt) => {
                                  const isSelected = selectedLetters.includes(opt.letter.toUpperCase());
                                  const isOptCorrect = isPassageGraded && (
                                    correctLetters.has(opt.letter.toUpperCase()) ||
                                    (q.acceptedAnswers || []).some(a => a.toString().trim().toLowerCase() === (opt.text || '').toLowerCase())
                                  );

                                  let cardStyle = 'border-gray-200 hover:border-blue-300 hover:bg-blue-50/40 text-gray-800';
                                  if (isSelected && !isPassageGraded) {
                                    cardStyle = 'border-blue-600 bg-blue-50 text-blue-900 shadow-xs ring-2 ring-blue-500/20';
                                  }
                                  if (isPassageGraded) {
                                    if (isOptCorrect) {
                                      cardStyle = 'border-emerald-500 bg-emerald-100/70 text-emerald-950 font-semibold ring-2 ring-emerald-500/30';
                                    } else if (isSelected && !isOptCorrect) {
                                      cardStyle = 'border-rose-500 bg-rose-100/70 text-rose-950 line-through ring-2 ring-rose-500/30';
                                    } else {
                                      cardStyle = 'border-gray-200 opacity-60 text-gray-500';
                                    }
                                  }

                                  return (
                                    <button
                                      key={opt.letter}
                                      type="button"
                                      disabled={isPassageGraded}
                                      onClick={() => handleSelectChoice(q, opt.letter)}
                                      className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${cardStyle}`}
                                    >
                                      <span className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                                        isSelected && maxChoices > 1 && !isPassageGraded
                                          ? 'bg-blue-600 text-white'
                                          : isSelected
                                            ? 'bg-blue-600 text-white' 
                                            : (isPassageGraded && isOptCorrect ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-700')
                                      }`}>
                                        {isSelected && maxChoices > 1 && !isPassageGraded ? (
                                          <Check size={14} strokeWidth={3} />
                                        ) : isPassageGraded && isOptCorrect ? (
                                          <Check size={14} strokeWidth={3} />
                                        ) : (
                                          opt.letter
                                        )}
                                      </span>
                                      <span className="text-sm leading-relaxed"><FormattedText text={opt.text} /></span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })() : (
                          /* Text Input for Short Answer / Fill in the blank */
                          <div className="space-y-3">
                            <div className="relative max-w-lg">
                              <input
                                type="text"
                                disabled={isPassageGraded}
                                value={userVal}
                                onChange={(e) => handleInputChange(q.id, e.target.value)}
                                placeholder={q.placeholder || 'Điền câu trả lời...'}
                                className={`w-full px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all focus:outline-none focus:ring-2 ${
                                  isPassageGraded 
                                    ? (correct 
                                        ? 'bg-emerald-50 border-emerald-400 text-emerald-900 ring-emerald-300' 
                                        : 'bg-rose-50 border-rose-400 text-rose-900 ring-rose-300')
                                    : 'bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-100 text-gray-900'
                                }`}
                              />
                              {isPassageGraded && (
                                <span className="absolute right-3 top-3">
                                  {correct ? (
                                    <CheckCircle2 size={18} className="text-emerald-600" />
                                  ) : (
                                    <XCircle size={18} className="text-rose-600" />
                                  )}
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Evidence & Explanation box when submitted or graded */}
                        {isPassageGraded && (
                          <div className="mt-4 p-4 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm space-y-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-bold text-gray-700">Đáp án chuẩn:</span>
                              <span className="font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                                {isChoice
                                  ? (getMaxChoices(q) > 1
                                      ? q.primaryAnswer
                                      : `${q.primaryAnswer}. ${q.options?.find(o => o.letter === q.primaryAnswer)?.text || ''}`)
                                  : q.primaryAnswer}
                              </span>
                            </div>
                            {q.evidence && (
                              <div className="text-gray-700">
                                <strong className="text-gray-900">
                                  {activePassage.audioSrc || activePassage.hasAudio ? 'Trích dẫn Audio:' : 'Dẫn chứng / Căn cứ:'}
                                </strong>{' '}
                                "{q.evidence}"
                              </div>
                            )}
                            {q.explanation && (
                              <div className="text-gray-700 leading-relaxed">
                                <strong className="text-gray-900">Giải thích chi tiết:</strong> {q.explanation}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      </Fragment>
                    );
                  })}
                </div>

                {/* MODULAR INSTANT GRADING BAR FOR ACTIVE PASSAGE */}
                {!isLive && activePassage.questions && activePassage.questions.length > 0 && (() => {
                  const passQuestions = activePassage.questions;
                  const passAnsweredCount = passQuestions.filter(q => answers[q.id] && answers[q.id].toString().trim() !== '').length;
                  const passCorrectCount = passQuestions.filter(q => isQuestionCorrect(q)).length;
                  const passPercent = passQuestions.length > 0 ? Math.round((passCorrectCount / passQuestions.length) * 100) : 0;
                  const isGraded = isSubmitted || !!evaluatedPassages[activePassage.id];

                  return (
                    <div className="my-6">
                      {!isGraded ? (
                        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/90 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                          <div className="text-left">
                            <div className="text-xs font-bold text-blue-900 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                              <CheckSquare size={15} className="text-blue-600" />
                              <span>Tiến độ bài này: {passAnsweredCount} / {passQuestions.length} câu đã làm</span>
                            </div>
                            <p className="text-xs text-blue-700">
                              Bạn có thể chấm điểm ngay cho bài tập này để kiểm tra câu đúng/sai và xem giải thích chi tiết.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleGradeCurrentPassage(activePassage.id)}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer shrink-0"
                          >
                            <CheckCircle2 size={16} />
                            <span>🎯 Chấm điểm bài tập này ({passQuestions.length} câu)</span>
                          </button>
                        </div>
                      ) : (
                        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                          <div className="text-left">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <span className="text-sm sm:text-base font-black text-emerald-950">
                                Kết quả: Đúng {passCorrectCount} / {passQuestions.length} câu ({passPercent}%)
                              </span>
                              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                passPercent >= 80 ? 'bg-emerald-200 text-emerald-900' :
                                passPercent >= 50 ? 'bg-amber-200 text-amber-900' : 'bg-rose-200 text-rose-900'
                              }`}>
                                {passPercent >= 80 ? 'Xuất sắc' : passPercent >= 50 ? 'Khá tốt' : 'Cần ôn thêm'}
                              </span>
                            </div>
                            <p className="text-xs text-emerald-800">
                              Đã mở khóa toàn bộ đáp án chuẩn, trích dẫn audio và lời giải chi tiết bên trên.
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0 flex-wrap">
                            <button
                              type="button"
                              onClick={() => handleResetCurrentPassage(activePassage.id)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-gray-100 text-gray-700 text-xs font-bold border border-gray-200 transition-colors cursor-pointer shadow-2xs"
                            >
                              <RotateCcw size={14} />
                              <span>🔄 Làm lại bài này</span>
                            </button>
                            {nextPassage && (
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveTabId(nextPassage.id);
                                  window.scrollTo({ top: 0, behavior: 'smooth' });
                                }}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs hover:shadow transition-all cursor-pointer"
                              >
                                <span>Sang {nextPassage.shortTitle || 'bài tiếp theo'} ➔</span>
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Navigation at bottom of Active Part */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-white rounded-2xl border border-gray-200 shadow-xs">
                  {prevPassage ? (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTabId(prevPassage.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer group"
                    >
                      <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
                      <span>Quay lại {prevPassage.shortTitle || `Part ${currentPassageIndex}`}</span>
                    </button>
                  ) : <div />}

                  {nextPassage ? (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTabId(nextPassage.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer group shrink-0"
                    >
                      <span>Sang {nextPassage.shortTitle || `Part ${currentPassageIndex + 2}`}</span>
                      <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  ) : (
                    !isSubmitted ? (
                      <button
                        type="button"
                        onClick={() => handleSubmit(false)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
                      >
                        <CheckCircle2 size={16} />
                        <span>{isLive ? 'Nộp bài trực tiếp' : 'Hoàn thành & Nộp bài chấm điểm'}</span>
                      </button>
                    ) : !isLive ? (
                      <button
                        type="button"
                        onClick={() => setShowResultsModal(true)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
                      >
                        <Trophy size={16} />
                        <span>Xem bảng điểm tổng kết</span>
                      </button>
                    ) : null
                  )}
                </div>

              </div>
            )}

          </div>
        )}
      </div>

      {/* Persistent CBT Bottom Action & Navigation Bar (Giống bên đề thi TestRoom) */}
      {!liveConfig?.hideFooter && (
      <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-gray-200 py-2.5 px-3 sm:px-6 z-40 shadow-2xl select-none">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Left: CBT Part Navigation Tabs */}
          <div className="flex items-center gap-2.5 overflow-x-auto w-full md:w-auto py-0.5 no-scrollbar">
            {bottomPassages.map((p, idx) => {
              const isActive = activeTabId === p.id;
              const pQuestions = p.questions || [];
              const pAnswered = pQuestions.filter(q => answers[q.id] && answers[q.id].toString().trim() !== '').length;
              const pIsGraded = isSubmitted || !!evaluatedPassages[p.id];
              const pCorrect = pIsGraded ? pQuestions.filter(q => isQuestionCorrect(q)).length : 0;
              const partLabel = p.tabLabel || (passages.length > 4 ? `EX ${p.exNumber || idx + 1}` : `PART ${idx + 1}`);

              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setActiveTabId(p.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`group flex flex-col items-start cursor-pointer transition-all px-3 py-1.5 rounded-xl border shrink-0 ${
                    isActive
                      ? 'bg-blue-50/90 border-blue-500 shadow-2xs'
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100 hover:border-gray-300'
                  }`}
                  title={`Chuyển sang ${p.shortTitle || p.title}`}
                >
                  {/* Top indicator bar */}
                  <div className={`w-full h-[2.5px] rounded-full mb-1 transition-all ${
                    isActive ? 'bg-blue-600' : 'bg-transparent group-hover:bg-gray-300'
                  }`} />
                  
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-black uppercase tracking-wider ${
                      isActive ? 'text-blue-700' : 'text-gray-700'
                    }`}>
                      {partLabel}
                    </span>
                    {passages.length <= 4 && (
                      <span className="text-xs text-gray-500 hidden sm:inline font-medium">
                        {p.shortTitle ? p.shortTitle.split(':')[1] || p.shortTitle : p.title}
                      </span>
                    )}
                    <span className={`text-[11px] font-bold px-1.5 py-0.2 rounded-md ${
                      pIsGraded
                        ? (pCorrect === pQuestions.length ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700')
                        : (isActive ? 'bg-blue-200/70 text-blue-900' : 'bg-gray-200 text-gray-600')
                    }`}>
                      {pIsGraded ? `${pCorrect}/${pQuestions.length}` : `${pAnswered}/${pQuestions.length}`}
                    </span>
                  </div>
                </button>
              );
            })}

            {/* Question Palette for active passage */}
            {activePassage.questions && activePassage.questions.length > 0 && (
              <div className="hidden sm:flex items-center gap-1 sm:gap-1.5 pl-2 border-l border-gray-200 shrink-0 overflow-x-auto no-scrollbar max-w-xs md:max-w-md">
                {activePassage.questions.map(q => {
                  const isAns = answers[q.id] && answers[q.id].toString().trim() !== '';
                  const isQGraded = isSubmitted || !!evaluatedPassages[activePassage.id];
                  const isCorrect = isQGraded && isQuestionCorrect(q);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => scrollToQuestion(q.id, activePassage.id)}
                      className="group flex flex-col items-center cursor-pointer p-0.5 focus:outline-none transition-all"
                      title={`Câu ${q.number}${isQGraded ? (isCorrect ? ' (Đúng)' : ' (Sai)') : (isAns ? ' (Đã làm)' : ' (Chưa làm)')}`}
                    >
                      {/* Top indicator dash */}
                      <span className={`w-3.5 h-[2px] rounded-full mb-1 transition-all ${
                        isQGraded
                          ? (isCorrect ? 'bg-emerald-500' : 'bg-rose-500')
                          : (isAns ? 'bg-blue-600' : 'bg-gray-300 group-hover:bg-gray-400')
                      }`} />
                      
                      {/* Number pill */}
                      <div className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold transition-all ${
                        isQGraded
                          ? (isCorrect ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white')
                          : (isAns ? 'bg-blue-50 text-blue-700 border border-blue-200 font-extrabold' : 'text-gray-600 hover:bg-gray-100')
                      }`}>
                        {q.number}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Overall progress indicator */}
            <div className="hidden lg:flex items-center gap-2 ml-1 pl-3 border-l border-gray-200 shrink-0">
              <div className="w-20 bg-gray-200 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.round((answeredCount / totalQuestions) * 100)}%` }}
                />
              </div>
              <span className="text-[11px] font-bold text-gray-500 whitespace-nowrap">
                {answeredCount}/{totalQuestions} câu ({Math.round((answeredCount / totalQuestions) * 100)}%)
              </span>
            </div>
          </div>

          {/* Right: Action Buttons */}
          <div className="flex items-center gap-2 shrink-0 w-full md:w-auto justify-end">
            {!isSubmitted ? (
              <>
                {!isLive && (
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Save size={15} />
                  <span>Lưu nháp</span>
                </button>
                )}
                <button
                  type="button"
                  onClick={() => handleSubmit(false)}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer"
                >
                  <Send size={15} />
                  <span>{isLive ? 'Nộp bài' : 'Nộp bài chấm điểm'}</span>
                </button>
              </>
            ) : !isLive ? (
              <>
                <button
                  type="button"
                  onClick={() => setShowResultsModal(true)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Trophy size={15} />
                  <span>Xem kết quả ({score}/{totalQuestions})</span>
                </button>
                <button
                  type="button"
                  onClick={handleRetake}
                  className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw size={15} />
                  <span>Làm lại bài</span>
                </button>
              </>
            ) : null}
          </div>

        </div>
      </div>
      )}

      {/* Results Modal */}
      {showResultsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gray-100 text-center relative overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-blue-500/10 to-transparent pointer-events-none" />

            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-200 text-amber-900 mx-auto flex items-center justify-center shadow-lg mb-4">
              <Trophy size={32} />
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight mb-1">
              Kết Quả Bài Làm {homework.title}
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mb-6">
              {homework.title}
            </p>

            {/* Score Big Display */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-5 mb-6">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
                Tổng số điểm đạt được
              </div>
              <div className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">
                {score} <span className="text-2xl font-bold text-gray-400">/ {totalQuestions}</span>
              </div>
              <div className="text-sm font-bold text-emerald-600 mt-2">
                Tỷ lệ chính xác: {Math.round((score / totalQuestions) * 100)}%
              </div>

              {/* Submission status notice */}
              <div className="mt-3 pt-3 border-t border-blue-100 text-xs flex items-center justify-center gap-1.5 font-medium">
                {submissionStatus === 'submitting' && (
                  <span className="text-blue-600 animate-pulse">
                    ⏳ Đang gửi kết quả về Google Sheets & Email giáo viên...
                  </span>
                )}
                {submissionStatus === 'success' && (
                  <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 size={13} className="text-emerald-600" />
                    Đã gửi kết quả (Học sinh: <strong>{student.name}</strong> - <strong>{student.className}</strong>) về hệ thống thành công!
                  </span>
                )}
                {submissionStatus === 'error' && (
                  <span className="text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                    ⚠️ Đã lưu điểm trên máy. Đang gửi đồng bộ dữ liệu về hệ thống...
                  </span>
                )}
              </div>
            </div>

            {/* Part Breakdown */}
            <div className="grid grid-cols-2 gap-3 mb-6 text-left max-h-56 overflow-y-auto pr-1">
              {passages.map((p, idx) => {
                const pQs = p.questions || [];
                const pCorrect = pQs.filter(q => isQuestionCorrect(q)).length;
                return (
                  <div key={p.id} className="p-3 rounded-xl bg-gray-50 border border-gray-200 text-xs">
                    <div className="font-bold text-gray-800 truncate mb-1">
                      Part {idx + 1}: {p.shortTitle}
                    </div>
                    <div className="font-extrabold text-blue-700 text-sm">
                      {pCorrect} / {pQs.length} câu đúng
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-2.5">
              <button
                onClick={() => setShowResultsModal(false)}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm transition-colors"
              >
                Xem chi tiết lời giải & bằng chứng
              </button>
              <button
                onClick={handleRetake}
                className="w-full py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-sm transition-colors"
              >
                Làm lại từ đầu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Student Required Modal for Listening Homework */}
      {!isLive && (
      <StudentRequiredModal
        isOpen={showStudentModal}
        allowClose={false}
        defaultLevel={homework?.level || homework?.title || ''}
        onClose={() => {
          if (student.name && student.className) {
            setShowStudentModal(false);
          }
        }}
        onConfirm={(updated) => {
          setStudent(updated);
          setShowStudentModal(false);
        }}
        title={mode === 'practice' ? "Thông tin người luyện tập (Practice)" : "Thông tin học sinh (Homework)"}
        subtitle="Vui lòng xác nhận Họ tên và Mã lớp trước khi làm bài để kết quả được lưu và gửi đến giáo viên."
      />
      )}

    </div>
  );
}
