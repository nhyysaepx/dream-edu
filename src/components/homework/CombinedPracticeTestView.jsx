import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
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
  BookOpen,
  PenTool,
  Trophy,
  ChevronDown,
  ChevronUp,
  FileText,
  Volume2,
  Clock,
  Highlighter,
  StickyNote,
  Copy,
  ClipboardPaste,
  Trash2,
  Edit3,
  Quote,
  X,
  Check,
  Sparkles,
  Info,
  ZoomIn,
  LocateFixed,
  Eye,
  EyeOff
} from 'lucide-react';
import AudioPlayer from '../AudioPlayer';
import StudentRequiredModal from '../StudentRequiredModal';
import StudentBadge from '../StudentBadge';
import { getStoredStudent } from '../../utils/studentStorage';
import { submitHomeworkOrPracticeResult } from '../../services/submissionService';
import { checkShortAnswer as checkIeltsShortAnswer } from './ReadingHomeworkView';
import { playCorrectSound, playWrongSound, triggerCelebration } from '../../utils/speechUtils';
import {
  computeExerciseContentVersion,
  validateAndLoadExerciseStorage,
  saveExerciseDraft,
  saveExerciseHistory,
  saveExerciseNotes,
  saveExercisePassageHtml
} from '../../utils/exerciseStorage';

function countWords(str) {
  if (!str || !str.trim()) return 0;
  return str.trim().split(/\s+/).filter(Boolean).length;
}

function scrollChildIntoContainer(container, child, block = 'center') {
  if (!container || !child) return;
  const containerRect = container.getBoundingClientRect();
  const childRect = child.getBoundingClientRect();
  let targetScrollTop;
  if (block === 'start') {
    targetScrollTop = childRect.top - containerRect.top + container.scrollTop - 16;
  } else {
    const offset = (containerRect.height - childRect.height) / 2;
    targetScrollTop = childRect.top - containerRect.top + container.scrollTop - offset;
  }
  container.scrollTo({
    top: Math.max(0, targetScrollTop),
    behavior: 'smooth'
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatReadingPassageToHtml(content, title, subtitle) {
  const paragraphs = (content || '')
    .split('\n\n')
    .map((p) => p.trim())
    .filter((p) => p && p !== (title || '').trim() && p !== (subtitle || '').trim());

  const blocks = [];
  let pendingLabel = null;

  paragraphs.forEach((p) => {
    if (/^[A-J]$/.test(p)) {
      pendingLabel = p;
      return;
    }

    const bodyHtml = escapeHtml(p).replace(/\n/g, '<br/>');
    if (pendingLabel) {
      blocks.push(
        `<p class="leading-relaxed mb-4" data-paragraph="${pendingLabel}"><span class="inline-flex items-center justify-center w-6 h-6 rounded-md bg-primary/10 text-primary font-black text-xs mr-2 align-baseline select-none">${pendingLabel}</span>${bodyHtml}</p>`
      );
      pendingLabel = null;
    } else {
      blocks.push(`<p class="leading-relaxed mb-4">${bodyHtml}</p>`);
    }
  });

  return blocks.join('');
}

function unwrapElement(el) {
  if (!el || !el.parentNode) return;
  const parent = el.parentNode;
  while (el.firstChild) {
    parent.insertBefore(el.firstChild, el);
  }
  parent.removeChild(el);
}

function cleanPassageHtml(rawHtml, origContent, origTitle, origSubtitle) {
  const fallback = formatReadingPassageToHtml(origContent, origTitle, origSubtitle);
  if (!rawHtml) return fallback;
  try {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = rawHtml;
    tempDiv.querySelectorAll('mark').forEach((m) => {
      if (!m.textContent || !m.textContent.trim()) {
        unwrapElement(m);
      }
    });
    const origTextLen = (origContent || '').replace(/\s+/g, ' ').trim().length;
    const savedTextLen = (tempDiv.textContent || '').replace(/\s+/g, ' ').trim().length;
    if (Math.abs(origTextLen - savedTextLen) > 120) {
      return fallback;
    }
    return tempDiv.innerHTML || fallback;
  } catch {
    return fallback;
  }
}

const PassageRenderer = React.memo(function PassageRenderer({
  html,
  fontClass,
  onClick,
  onMouseUp,
  containerRef
}) {
  return (
    <div
      id="combined-passage-container"
      ref={containerRef}
      onClick={onClick}
      onMouseUp={onMouseUp}
      className={`text-gray-800 ${fontClass} font-normal space-y-4 leading-relaxed select-text`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

export default function CombinedPracticeTestView({
  test,
  mode = 'practice',
  parentPath = '/practice',
  parentLabel = 'Phòng Luyện tập',
  storagePrefix = 'dream_practice_',
  historyKey = 'dream_practice_history'
}) {
  const testId = test?.id || 'pre-ielts-test-1';
  const rawPassages = test?.passages;
  const passages = useMemo(() => rawPassages || [], [rawPassages]);
  const listeningPassages = useMemo(
    () => passages.filter((p) => p.skill === 'Listening'),
    [passages]
  );
  const readingPassage = useMemo(
    () => passages.find((p) => p.skill === 'Reading') || null,
    [passages]
  );
  const writingTask = test?.writingTask || null;
  const writingKey = writingTask?.id || 'writing_task_1';

  const contentVersion = useMemo(() => computeExerciseContentVersion(test), [test]);

  const [initialStorage] = useState(() =>
    validateAndLoadExerciseStorage({
      exercise: test,
      storagePrefix,
      historyKey,
      includeHtmls: true,
      cleanHtmlFn: (raw, orig, title) =>
        cleanPassageHtml(raw, orig, title, readingPassage?.subtitle)
    })
  );

  // Stage order: 'listening' -> 'reading' -> 'writing'
  const [activeStage, setActiveStage] = useState('listening');
  const [activeListeningPartId, setActiveListeningPartId] = useState(
    listeningPassages[0]?.id || 'l_p1'
  );

  const [answers, setAnswers] = useState(() => initialStorage.answers || {});
  const [isSubmitted, setIsSubmitted] = useState(() => Boolean(initialStorage.isSubmitted));
  const [showResultsModal, setShowResultsModal] = useState(false);
  const [saveToast, setSaveToast] = useState(false);
  const [copyToast, setCopyToast] = useState(false);
  const [expandedTranscripts, setExpandedTranscripts] = useState({});
  const [expandedExplanations, setExpandedExplanations] = useState({});
  const [showImageZoomModal, setShowImageZoomModal] = useState(false);

  const hasDirtyDraftRef = useRef(false);
  const startTimeRef = useRef(0);
  useEffect(() => {
    startTimeRef.current = Date.now();
  }, []);

  // Student info modal
  const [student, setStudent] = useState(() => getStoredStudent());
  const [showStudentModal, setShowStudentModal] = useState(true);
  const [submissionStatus, setSubmissionStatus] = useState(null);

  // Auto-save draft
  useEffect(() => {
    if (isSubmitted || !hasDirtyDraftRef.current) return;
    const timer = setTimeout(() => {
      saveExerciseDraft({
        storagePrefix,
        id: testId,
        answers,
        contentVersion
      });
    }, 600);
    return () => clearTimeout(timer);
  }, [answers, isSubmitted, storagePrefix, testId, contentVersion]);

  // Split-screen state (shared responsive logic for Reading & Writing)
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.innerWidth >= 1024;
  });
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Reading split & notes
  const [readingSplitPct, setReadingSplitPct] = useState(50);
  const [writingSplitPct, setWritingSplitPct] = useState(48);
  const [activeDragTarget, setActiveDragTarget] = useState(null); // 'reading' | 'writing' | null
  const readingSplitRef = useRef(null);
  const writingSplitRef = useRef(null);

  const handleDragMove = useCallback(
    (e) => {
      if (!activeDragTarget) return;
      const container =
        activeDragTarget === 'reading' ? readingSplitRef.current : writingSplitRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      if (!rect.width) return;
      const pct = Math.min(72, Math.max(28, ((e.clientX - rect.left) / rect.width) * 100));
      const rounded = Math.round(pct * 10) / 10;
      if (activeDragTarget === 'reading') {
        setReadingSplitPct(rounded);
      } else {
        setWritingSplitPct(rounded);
      }
    },
    [activeDragTarget]
  );

  const handleDragEnd = useCallback(() => {
    if (activeDragTarget) {
      setActiveDragTarget(null);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }
  }, [activeDragTarget]);

  useEffect(() => {
    if (activeDragTarget) {
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
      window.addEventListener('mousemove', handleDragMove);
      window.addEventListener('mouseup', handleDragEnd);
      return () => {
        window.removeEventListener('mousemove', handleDragMove);
        window.removeEventListener('mouseup', handleDragEnd);
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      };
    }
  }, [activeDragTarget, handleDragMove, handleDragEnd]);

  // Reading Highlight / Notes / Font Controls
  const passageContainerRef = useRef(null);
  const passageScrollContainerRef = useRef(null);
  const readingQuestionsScrollRef = useRef(null);
  const savedRangeRef = useRef(null);
  const [selectionPopup, setSelectionPopup] = useState(null);
  const [fontSize, setFontSize] = useState('base');
  const [notes, setNotes] = useState(() => initialStorage.notes || {});
  const [isNotesOpen, setIsNotesOpen] = useState(() =>
    Object.values(initialStorage.notes || {}).some((n) => n.passageId === readingPassage?.id)
  );
  const [activeNoteId, setActiveNoteId] = useState(null);
  const [draftNoteContent, setDraftNoteContent] = useState('');

  const [passageHtmls, setPassageHtmls] = useState(() => {
    if (!readingPassage) return {};
    return {
      [readingPassage.id]:
        initialStorage.htmls?.[readingPassage.id] ||
        formatReadingPassageToHtml(
          readingPassage.content,
          readingPassage.title,
          readingPassage.subtitle
        )
    };
  });

  const readingNotesList = useMemo(() => {
    if (!readingPassage) return [];
    return Object.values(notes).filter((n) => n.passageId === readingPassage.id);
  }, [notes, readingPassage]);

  const saveCurrentPassageHtml = useCallback(() => {
    if (!readingPassage || !passageContainerRef.current) return;
    const html = passageContainerRef.current.innerHTML;
    setPassageHtmls((prev) => ({ ...prev, [readingPassage.id]: html }));
    saveExercisePassageHtml({
      storagePrefix,
      id: testId,
      passageId: readingPassage.id,
      html,
      contentVersion
    });
  }, [readingPassage, storagePrefix, testId, contentVersion]);

  const handlePassageMouseUp = useCallback((e) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (e.target.closest('#combined-selection-popup') || e.target.closest('button')) return;

    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || !selection.toString().trim()) {
      setSelectionPopup(null);
      savedRangeRef.current = null;
      return;
    }

    if (passageContainerRef.current && passageContainerRef.current.contains(selection.anchorNode)) {
      const text = selection.toString().trim();
      if (!text) return;
      const range = selection.getRangeAt(0);
      savedRangeRef.current = range.cloneRange();
      const rect = range.getBoundingClientRect();
      setSelectionPopup({
        text,
        x: Math.max(120, Math.min(window.innerWidth - 120, rect.left + rect.width / 2)),
        y: Math.max(70, rect.top - 8)
      });
    } else {
      setSelectionPopup(null);
      savedRangeRef.current = null;
    }
  }, []);

  useEffect(() => {
    const closePopup = (e) => {
      if (!e.target.closest('#combined-selection-popup') && !e.target.closest('#combined-passage-container')) {
        setSelectionPopup(null);
      }
    };
    document.addEventListener('mousedown', closePopup);
    return () => document.removeEventListener('mousedown', closePopup);
  }, []);

  const applyHighlight = () => {
    let range = null;
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0 && !selection.isCollapsed) {
      range = selection.getRangeAt(0);
    } else if (savedRangeRef.current) {
      range = savedRangeRef.current;
    }
    if (!range || range.collapsed || !range.toString().trim()) {
      setSelectionPopup(null);
      return;
    }

    const mark = document.createElement('mark');
    mark.dataset.annotationType = 'highlight';
    mark.setAttribute(
      'style',
      'background-color: #fef08a !important; color: #111827 !important; padding: 2px 4px !important; border-radius: 4px !important; cursor: pointer !important; display: inline !important; -webkit-box-decoration-break: clone; box-decoration-break: clone;'
    );
    mark.title = 'Bấm để xóa tô màu';

    let ok = false;
    try {
      range.surroundContents(mark);
      ok = true;
    } catch {
      try {
        const frag = range.extractContents();
        if (frag.textContent && frag.textContent.trim()) {
          mark.appendChild(frag);
          range.insertNode(mark);
          ok = true;
        }
      } catch {
        ok = false;
      }
    }

    if (ok && mark.textContent?.trim()) {
      saveCurrentPassageHtml();
    } else {
      unwrapElement(mark);
    }
    window.getSelection()?.removeAllRanges();
    savedRangeRef.current = null;
    setSelectionPopup(null);
  };

  const applyNote = () => {
    if (!readingPassage) return;
    let range = null;
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0 && !selection.isCollapsed) {
      range = selection.getRangeAt(0);
    } else if (savedRangeRef.current) {
      range = savedRangeRef.current;
    }
    const selectedText = selectionPopup?.text || range?.toString().trim();
    if (!range || range.collapsed || !selectedText) {
      setSelectionPopup(null);
      return;
    }

    const noteId = `note-${Date.now()}`;
    const mark = document.createElement('mark');
    mark.id = noteId;
    mark.dataset.noteId = noteId;
    mark.dataset.annotationType = 'note';
    mark.setAttribute(
      'style',
      'background-color: #fde68a !important; color: #451a03 !important; border-bottom: 2px solid #d97706 !important; padding: 2px 4px !important; border-radius: 4px !important; font-weight: 600 !important; cursor: pointer !important; display: inline !important; -webkit-box-decoration-break: clone; box-decoration-break: clone;'
    );

    let ok = false;
    try {
      range.surroundContents(mark);
      ok = true;
    } catch {
      try {
        const frag = range.extractContents();
        if (frag.textContent && frag.textContent.trim()) {
          mark.appendChild(frag);
          range.insertNode(mark);
          ok = true;
        }
      } catch {
        ok = false;
      }
    }

    if (ok && mark.textContent?.trim()) {
      saveCurrentPassageHtml();
      const newNote = {
        id: noteId,
        passageId: readingPassage.id,
        text: selectedText,
        content: '',
        createdAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
      };
      setNotes((prev) => {
        const updated = { ...prev, [noteId]: newNote };
        saveExerciseNotes({ storagePrefix, id: testId, notes: updated, contentVersion });
        return updated;
      });
      setIsNotesOpen(true);
      setActiveNoteId(noteId);
      setDraftNoteContent('');
    } else {
      unwrapElement(mark);
    }
    window.getSelection()?.removeAllRanges();
    savedRangeRef.current = null;
    setSelectionPopup(null);
  };

  const handleCopySelection = async () => {
    const text = selectionPopup?.text || window.getSelection()?.toString().trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopyToast(true);
      setTimeout(() => setCopyToast(false), 2000);
    } catch {
      // ignore clipboard errors
    }
    setSelectionPopup(null);
  };

  const handlePassageClick = useCallback(
    (e) => {
      const mark = e.target.closest('mark');
      if (!mark) return;
      const noteId = mark.dataset.noteId;
      const type = mark.dataset.annotationType;
      if (type === 'note' && noteId) {
        setIsNotesOpen(true);
        setActiveNoteId(noteId);
        setDraftNoteContent(notes[noteId]?.content || '');
      } else if (type === 'highlight') {
        if (window.confirm('Bạn có muốn xóa đoạn tô màu này không?')) {
          unwrapElement(mark);
          saveCurrentPassageHtml();
        }
      }
    },
    [notes, saveCurrentPassageHtml]
  );

  const handleSaveNoteContent = () => {
    if (!activeNoteId) return;
    setNotes((prev) => {
      const updated = {
        ...prev,
        [activeNoteId]: {
          ...prev[activeNoteId],
          content: draftNoteContent
        }
      };
      saveExerciseNotes({ storagePrefix, id: testId, notes: updated, contentVersion });
      return updated;
    });
    setActiveNoteId(null);
  };

  const handleDeleteNote = (noteId) => {
    const mark = passageContainerRef.current?.querySelector(`mark[data-note-id="${noteId}"]`);
    if (mark) {
      unwrapElement(mark);
      saveCurrentPassageHtml();
    }
    setNotes((prev) => {
      const next = { ...prev };
      delete next[noteId];
      saveExerciseNotes({ storagePrefix, id: testId, notes: next, contentVersion });
      return next;
    });
    if (activeNoteId === noteId) setActiveNoteId(null);
  };

  const handleClearAnnotations = () => {
    if (!readingPassage) return;
    if (!window.confirm('Xóa toàn bộ tô màu và ghi chú trên bài đọc?')) return;
    const original = formatReadingPassageToHtml(
      readingPassage.content,
      readingPassage.title,
      readingPassage.subtitle
    );
    setPassageHtmls((prev) => ({ ...prev, [readingPassage.id]: original }));
    try {
      localStorage.removeItem(`${storagePrefix}${testId}_${readingPassage.id}_html`);
      setNotes((prev) => {
        const next = { ...prev };
        Object.keys(next).forEach((k) => {
          if (next[k].passageId === readingPassage.id) delete next[k];
        });
        saveExerciseNotes({ storagePrefix, id: testId, notes: next, contentVersion });
        return next;
      });
    } catch {
      // ignore
    }
    setActiveNoteId(null);
    setIsNotesOpen(false);
  };

  // Locate evidence in passage container smoothly after submission
  const handleLocateEvidence = (evidenceText) => {
    if (!evidenceText || !passageContainerRef.current || !passageScrollContainerRef.current) return;
    const snippet = evidenceText.split('...')[0].trim().slice(0, 50).toLowerCase();
    const paragraphs = Array.from(passageContainerRef.current.querySelectorAll('p'));
    const targetP = paragraphs.find((p) => (p.textContent || '').toLowerCase().includes(snippet));
    if (targetP) {
      scrollChildIntoContainer(passageScrollContainerRef.current, targetP, 'center');
      targetP.classList.add('ring-2', 'ring-amber-400', 'bg-amber-50/70', 'rounded-xl', 'p-2', 'transition-all');
      setTimeout(() => {
        targetP.classList.remove('ring-2', 'ring-amber-400', 'bg-amber-50/70', 'rounded-xl', 'p-2');
      }, 2200);
    }
  };

  // Questions lists & grading computation
  const listeningQuestions = useMemo(
    () =>
      listeningPassages.flatMap((p) =>
        (p.questions || []).map((q) => ({ ...q, passageId: p.id, partTitle: p.shortTitle || p.title }))
      ),
    [listeningPassages]
  );

  const readingQuestions = useMemo(
    () =>
      (readingPassage?.questions || []).map((q) => ({
        ...q,
        passageId: readingPassage.id
      })),
    [readingPassage]
  );

  const allObjectiveQuestions = useMemo(
    () => [...listeningQuestions, ...readingQuestions],
    [listeningQuestions, readingQuestions]
  );

  const checkObjectiveQuestion = useCallback(
    (q) => {
      const userAns = answers[q.id] || '';
      const accepted = [
        ...(Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers : []),
        q.primaryAnswer
      ].filter(Boolean);
      return checkIeltsShortAnswer(userAns, accepted);
    },
    [answers]
  );

  const listeningScore = useMemo(
    () => listeningQuestions.filter((q) => checkObjectiveQuestion(q)).length,
    [listeningQuestions, checkObjectiveQuestion]
  );
  const readingScore = useMemo(
    () => readingQuestions.filter((q) => checkObjectiveQuestion(q)).length,
    [readingQuestions, checkObjectiveQuestion]
  );
  const totalObjectiveScore = listeningScore + readingScore;
  const totalObjectiveQuestions = allObjectiveQuestions.length || 33;
  const overallPercentage = Math.round((totalObjectiveScore / totalObjectiveQuestions) * 100);

  const listeningAnsweredCount = useMemo(
    () => listeningQuestions.filter((q) => (answers[q.id] || '').toString().trim() !== '').length,
    [listeningQuestions, answers]
  );
  const readingAnsweredCount = useMemo(
    () => readingQuestions.filter((q) => (answers[q.id] || '').toString().trim() !== '').length,
    [readingQuestions, answers]
  );
  const totalAnsweredObjective = listeningAnsweredCount + readingAnsweredCount;

  const writingEssay = answers[writingKey] || '';
  const writingWordCount = useMemo(() => countWords(writingEssay), [writingEssay]);

  const handleAnswerChange = (qId, val) => {
    if (isSubmitted) return;
    hasDirtyDraftRef.current = true;
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  };

  const handleSaveDraft = () => {
    saveExerciseDraft({
      storagePrefix,
      id: testId,
      answers,
      contentVersion
    });
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2400);
  };

  const goToStage = (stage) => {
    setActiveStage(stage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Final submission (ONLY triggered from final Writing stage!)
  const handleSubmitFinal = () => {
    if (isSubmitted) return;

    if (!student.name || !student.className) {
      setShowStudentModal(true);
      return;
    }

    const missingParts = [];
    if (totalAnsweredObjective < totalObjectiveQuestions) {
      missingParts.push(`${totalObjectiveQuestions - totalAnsweredObjective} câu Listening/Reading chưa điền`);
    }
    if (writingWordCount === 0) {
      missingParts.push('phần Writing Task 1 còn trống');
    }

    if (missingParts.length > 0) {
      const ok = window.confirm(
        `Bạn còn ${missingParts.join(' và ')}. Bạn có chắc chắn muốn nộp bài ngay bây giờ không?`
      );
      if (!ok) return;
    }

    const durationSeconds = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    setIsSubmitted(true);
    setShowResultsModal(true);

    saveExerciseHistory({
      historyKey,
      storagePrefix,
      id: testId,
      entry: {
        score: totalObjectiveScore,
        total: totalObjectiveQuestions,
        listeningScore,
        readingScore,
        hasWriting: true,
        writingWordCount,
        submittedAt: new Date().toISOString()
      },
      contentVersion
    });
    saveExerciseDraft({
      storagePrefix,
      id: testId,
      answers,
      contentVersion
    });

    // Build detailed wrong items + full Writing essay for Google Sheets & Teacher Email
    const wrongListening = listeningQuestions
      .filter((q) => !checkObjectiveQuestion(q))
      .map((q) => {
        const userVal = (answers[q.id] || '').toString().trim() || '(Bỏ trống)';
        return `[Listening Q${q.number}]: "${userVal}" [Đúng: "${q.primaryAnswer}"]`;
      });
    const wrongReading = readingQuestions
      .filter((q) => !checkObjectiveQuestion(q))
      .map((q) => {
        const userVal = (answers[q.id] || '').toString().trim() || '(Bỏ trống)';
        return `[Reading Q${q.number}]: "${userVal}" [Đúng: "${q.primaryAnswer}"]`;
      });

    const summaryHeader = `[ĐIỂM CHI TIẾT: Listening ${listeningScore}/${listeningQuestions.length} | Reading ${readingScore}/${readingQuestions.length} | Writing Task 1: ${writingWordCount} từ]`;
    const essayBlock = `[BÀI VIẾT WRITING TASK 1 (${writingWordCount} từ)]:\n${writingEssay.trim() || '(Học sinh chưa viết bài)'}`;
    const wrongSection =
      wrongListening.length + wrongReading.length > 0
        ? `[CÁC CÂU CHƯA ĐÚNG]:\n${[...wrongListening, ...wrongReading].join('\n')}`
        : '[CÁC CÂU CHƯA ĐÚNG]: Không có (Đúng 100% Listening & Reading)';
    const fullWrongAndWritingSummary = [
      summaryHeader,
      essayBlock,
      wrongSection
    ].join('\n\n');

    setSubmissionStatus('submitting');
    submitHomeworkOrPracticeResult({
      studentName: student.name,
      className: student.className,
      moduleId: testId,
      testTitle: test.title,
      score: totalObjectiveScore,
      total: totalObjectiveQuestions,
      percentage: overallPercentage,
      duration: durationSeconds,
      wrongAnswers: fullWrongAndWritingSummary,
      writingText: writingEssay.trim(),
      answersPayload: {
        ...answers,
        writing_task_1: writingEssay,
        writingWordCount,
        listeningScore,
        listeningTotal: listeningQuestions.length,
        readingScore,
        readingTotal: readingQuestions.length
      },
      type: mode === 'practice' ? 'Practice' : 'Homework'
    })
      .then(() => setSubmissionStatus('success'))
      .catch((err) => {
        console.error('Submission error:', err);
        setSubmissionStatus('error');
      });

    if (overallPercentage >= 70) {
      playCorrectSound();
      triggerCelebration();
    } else {
      playWrongSound();
    }
  };

  const handleRetake = () => {
    if (
      !window.confirm(
        'Bạn có chắc chắn muốn làm lại toàn bộ bài Test từ đầu? Tất cả câu trả lời và bài viết Writing sẽ được đặt lại.'
      )
    ) {
      return;
    }
    hasDirtyDraftRef.current = false;
    setAnswers({});
    setIsSubmitted(false);
    setShowResultsModal(false);
    setSubmissionStatus(null);
    setExpandedTranscripts({});
    setExpandedExplanations({});
    setActiveStage('listening');
    setActiveListeningPartId(listeningPassages[0]?.id || 'l_p1');
    startTimeRef.current = Date.now();
    try {
      localStorage.removeItem(`${storagePrefix}${testId}_draft`);
      const history = JSON.parse(localStorage.getItem(historyKey) || '{}');
      delete history[testId];
      localStorage.setItem(historyKey, JSON.stringify(history));
    } catch {
      // ignore
    }
  };

  const activeListeningPassage =
    listeningPassages.find((p) => p.id === activeListeningPartId) || listeningPassages[0];
  const activeListeningIndex = listeningPassages.findIndex(
    (p) => p.id === activeListeningPassage?.id
  );
  const nextListeningPassage =
    activeListeningIndex >= 0 && activeListeningIndex < listeningPassages.length - 1
      ? listeningPassages[activeListeningIndex + 1]
      : null;

  const fontClass = {
    sm: 'text-sm leading-relaxed',
    base: 'text-[15.5px] leading-relaxed',
    lg: 'text-lg leading-loose'
  }[fontSize];

  const isOnFinalWritingStage = activeStage === 'writing';

  return (
    <div className="pt-20 pb-28 bg-[#f8fafc] min-h-screen text-left text-gray-900">
      {/* Save / Copy Toasts */}
      {saveToast && (
        <div className="fixed top-20 right-6 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 text-xs sm:text-sm font-bold">
          <CheckCircle2 size={17} />
          <span>Đã lưu nháp toàn bộ bài làm thành công!</span>
        </div>
      )}
      {copyToast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white text-xs font-bold px-4 py-2.5 rounded-2xl shadow-2xl flex items-center gap-2">
          <Check size={15} className="text-emerald-400" />
          <span>Đã sao chép văn bản! Nhấn Ctrl+V / Cmd+V hoặc nút Dán vào ô trả lời.</span>
        </div>
      )}

      {/* TOP BAR */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-30 shadow-xs">
        <div className="max-w-[1540px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to={parentPath}
              className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors shrink-0"
              title="Quay lại Phòng Luyện tập"
            >
              <ArrowLeft size={18} />
            </Link>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[11px] font-bold text-gray-500">
                <Link to={parentPath} className="hover:text-primary">
                  {parentLabel}
                </Link>
                <span>/</span>
                <span className="text-primary">{test.levelLabel || 'Pre IELTS'}</span>
                <span>/</span>
                <span className="text-indigo-700">{test.session}</span>
              </div>
              <h1 className="text-sm sm:text-base font-black text-gray-900 truncate">
                {test.title}
              </h1>
            </div>
          </div>

          {/* 3-Stage Stepper Pills: Listening -> Reading -> Writing */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl border border-gray-200/80">
            {[
              {
                id: 'listening',
                step: 1,
                label: 'Listening',
                badge: `${listeningAnsweredCount}/${listeningQuestions.length}`,
                icon: Headphones
              },
              {
                id: 'reading',
                step: 2,
                label: 'Reading',
                badge: `${readingAnsweredCount}/${readingQuestions.length}`,
                icon: BookOpen
              },
              {
                id: 'writing',
                step: 3,
                label: 'Writing',
                badge: `${writingWordCount} từ`,
                icon: PenTool
              }
            ].map((st) => {
              const Icon = st.icon;
              const isActive = activeStage === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => goToStage(st.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white/80'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-black ${
                      isActive ? 'bg-white/25 text-white' : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {st.step}
                  </span>
                  <Icon size={13} />
                  <span>{st.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-md font-bold hidden sm:inline ${
                      isActive ? 'bg-white/20 text-white' : 'bg-white text-gray-600 border border-gray-200'
                    }`}
                  >
                    {st.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: Student Badge, Save Draft, and Submit/Result ONLY on final Writing screen */}
          <div className="flex items-center gap-2 flex-wrap">
            <StudentBadge student={student} onEdit={() => setShowStudentModal(true)} />

            {!isSubmitted && (
              <button
                type="button"
                onClick={handleSaveDraft}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-colors cursor-pointer"
              >
                <Save size={14} />
                <span className="hidden sm:inline">Lưu nháp</span>
              </button>
            )}

            {/* STRICT RULE: Submit & View Result buttons appear ONLY on the final Writing screen */}
            {isOnFinalWritingStage &&
              (!isSubmitted ? (
                <button
                  type="button"
                  onClick={handleSubmitFinal}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-sm transition-all active:scale-95 cursor-pointer"
                >
                  <Send size={14} />
                  <span>Nộp bài</span>
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowResultsModal(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-sm transition-colors cursor-pointer"
                  >
                    <Trophy size={14} />
                    <span>Xem kết quả</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRetake}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <RotateCcw size={14} />
                    <span className="hidden sm:inline">Làm lại</span>
                  </button>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* STAGE 1: LISTENING                                                    */}
      {/* ===================================================================== */}
      {activeStage === 'listening' && activeListeningPassage && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
          {/* Banner */}
          <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-2xl p-5 sm:p-6 text-white shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-500/30 text-blue-200 text-xs font-bold uppercase border border-blue-400/20">
                    Phần 1 / 3 • Listening
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-white/10 text-blue-100 text-xs font-semibold">
                    {listeningQuestions.length} câu hỏi • 2 Audio Tracks
                  </span>
                </div>
                <h2 className="text-xl font-black tracking-tight">
                  LISTENING — Part 1 & Part 2
                </h2>
                <p className="text-xs sm:text-sm text-blue-100/90 mt-1">
                  Hoàn thành cả 2 phần Listening, sau đó bấm nút chuyển sang phần <strong>Reading</strong> rồi <strong>Writing</strong> để nộp bài ở cuối buổi.
                </p>
              </div>
              {isSubmitted && (
                <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-center shrink-0">
                  <div className="text-[11px] text-blue-200 font-bold uppercase">Điểm Listening</div>
                  <div className="text-2xl font-black">
                    {listeningScore} / {listeningQuestions.length}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Listening Part Tabs */}
          <div className="flex flex-wrap items-center gap-2.5">
            {listeningPassages.map((p) => {
              const isActive = p.id === activeListeningPassage.id;
              const pQs = p.questions || [];
              const pAns = pQs.filter((q) => (answers[q.id] || '').trim() !== '').length;
              const pCorrect = isSubmitted ? pQs.filter((q) => checkObjectiveQuestion(q)).length : 0;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveListeningPartId(p.id)}
                  className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <Headphones size={15} />
                  <span>{p.shortTitle}</span>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : isSubmitted
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {isSubmitted ? `${pCorrect}/${pQs.length}` : `${pAns}/${pQs.length}`}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Audio Player Card (Transcript unlocked ONLY after final submit) */}
          <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Volume2 size={20} className="text-blue-600 shrink-0" />
                <h3 className="font-bold text-gray-900 text-base sm:text-lg">
                  {activeListeningPassage.title}
                </h3>
              </div>
              {isSubmitted && activeListeningPassage.transcript && (
                <button
                  type="button"
                  onClick={() =>
                    setExpandedTranscripts((prev) => ({
                      ...prev,
                      [activeListeningPassage.id]: !prev[activeListeningPassage.id]
                    }))
                  }
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200"
                >
                  <FileText size={14} />
                  <span>
                    {expandedTranscripts[activeListeningPassage.id]
                      ? 'Ẩn Tapescript'
                      : 'Xem Tapescript'}
                  </span>
                  {expandedTranscripts[activeListeningPassage.id] ? (
                    <ChevronUp size={14} />
                  ) : (
                    <ChevronDown size={14} />
                  )}
                </button>
              )}
            </div>

            <AudioPlayer
              key={activeListeningPassage.id}
              src={activeListeningPassage.audioSrc}
              title={activeListeningPassage.title}
            />

            {isSubmitted && expandedTranscripts[activeListeningPassage.id] && (
              <div className="p-4 rounded-xl bg-slate-900 text-slate-100 text-xs sm:text-sm leading-relaxed font-mono whitespace-pre-wrap border border-slate-700 max-h-96 overflow-y-auto">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold mb-2 pb-1 border-b border-slate-800">
                  AUDIO TAPESCRIPT • {activeListeningPassage.trackLabel}
                </div>
                {activeListeningPassage.transcript}
              </div>
            )}
          </div>

          {/* Instruction Banner */}
          <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-xl p-4 text-blue-950 text-xs sm:text-sm">
            <div className="font-bold text-blue-900 mb-0.5">Hướng dẫn làm bài:</div>
            <p>{activeListeningPassage.instruction}</p>
            <div className="mt-2 inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-blue-100 text-blue-900 text-xs font-bold border border-blue-200">
              <span>Giới hạn từ:</span>
              <span className="font-mono font-black">{activeListeningPassage.wordLimit}</span>
            </div>
          </div>

          {/* PART 1 FORM TABLE RENDERER */}
          {activeListeningPassage.formRows && (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
              <div className="bg-slate-800 text-white px-5 py-3.5 font-black text-sm tracking-wide uppercase">
                {activeListeningPassage.formTitle}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <tbody className="divide-y divide-gray-200">
                    {activeListeningPassage.formRows.map((row, rIdx) => {
                      const q = row.questionId
                        ? activeListeningPassage.questions.find((item) => item.id === row.questionId)
                        : null;
                      const val = q ? answers[q.id] || '' : '';
                      const isCorrect = q && isSubmitted && checkObjectiveQuestion(q);

                      return (
                        <tr key={rIdx} id={q ? `l-q-${q.id}` : undefined} className="hover:bg-slate-50/60 transition-colors scroll-mt-28">
                          <td className="py-3.5 px-5 font-bold text-gray-800 w-48 sm:w-64 align-top bg-slate-50/40 border-r border-gray-100">
                            {row.label}
                          </td>
                          <td className="py-3 px-5 align-top">
                            {row.staticValue ? (
                              <span className="font-semibold text-gray-700">{row.staticValue}</span>
                            ) : q ? (
                              <div className="space-y-2.5">
                                <div className="flex items-center gap-2.5 flex-wrap">
                                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">
                                    {q.number}
                                  </span>
                                  {row.prefix && (
                                    <span className="font-bold text-gray-800">{row.prefix}</span>
                                  )}
                                  <div className="relative flex-1 min-w-[200px] max-w-sm">
                                    <input
                                      type="text"
                                      disabled={isSubmitted}
                                      value={val}
                                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                                      placeholder={q.placeholder || `Câu (${q.number})...`}
                                      className={`w-full px-3.5 py-2 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all ${
                                        isSubmitted
                                          ? isCorrect
                                            ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                                            : 'bg-rose-50 border-rose-400 text-rose-950'
                                          : 'bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-100'
                                      }`}
                                    />
                                    {isSubmitted && (
                                      <span className="absolute right-2.5 top-2.5">
                                        {isCorrect ? (
                                          <CheckCircle2 size={17} className="text-emerald-600" />
                                        ) : (
                                          <XCircle size={17} className="text-rose-600" />
                                        )}
                                      </span>
                                    )}
                                  </div>
                                </div>

                                {isSubmitted && (
                                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 text-xs space-y-1">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="font-bold text-gray-700">Đáp án chuẩn:</span>
                                      <span className="font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                                        {q.primaryAnswer}
                                      </span>
                                    </div>
                                    <div className="text-gray-700">
                                      <strong className="text-gray-900">Trích dẫn Audio:</strong> "{q.evidence}"
                                    </div>
                                    <div className="text-gray-700 leading-relaxed">
                                      <strong className="text-gray-900">Giải thích:</strong> {q.explanation}
                                    </div>
                                  </div>
                                )}
                              </div>
                            ) : null}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PART 2 NOTE SECTIONS RENDERER */}
          {activeListeningPassage.noteSections && (
            <div className="space-y-6">
              {activeListeningPassage.noteSections.map((sec) => (
                <div
                  key={sec.id}
                  className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden"
                >
                  <div className="px-5 py-3.5 bg-slate-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-black text-gray-900 text-sm sm:text-base">{sec.title}</h4>
                      <p className="text-xs text-gray-600 mt-0.5">{sec.instruction}</p>
                    </div>
                    <span className="text-[11px] font-mono font-black px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200">
                      {sec.wordLimit}
                    </span>
                  </div>

                  {sec.type === 'table' && (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-sm">
                        <tbody className="divide-y divide-gray-200">
                          {sec.rows.map((row, rIdx) => {
                            const q = activeListeningPassage.questions.find(
                              (item) => item.id === row.questionId
                            );
                            if (!q) return null;
                            const val = answers[q.id] || '';
                            const isCorrect = isSubmitted && checkObjectiveQuestion(q);

                            return (
                              <tr key={rIdx} id={`l-q-${q.id}`} className="hover:bg-slate-50/60 scroll-mt-28">
                                <td className="py-3.5 px-5 font-semibold text-gray-800 w-1/2 align-top border-r border-gray-100">
                                  {row.label}
                                </td>
                                <td className="py-3 px-5 align-top">
                                  <div className="space-y-2.5">
                                    <div className="flex items-center gap-2.5">
                                      <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">
                                        {q.number}
                                      </span>
                                      <div className="relative flex-1 max-w-sm">
                                        <input
                                          type="text"
                                          disabled={isSubmitted}
                                          value={val}
                                          onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                                          placeholder={q.placeholder || `Câu (${q.number})...`}
                                          className={`w-full px-3.5 py-2 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all ${
                                            isSubmitted
                                              ? isCorrect
                                                ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                                                : 'bg-rose-50 border-rose-400 text-rose-950'
                                              : 'bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-100'
                                          }`}
                                        />
                                        {isSubmitted && (
                                          <span className="absolute right-2.5 top-2.5">
                                            {isCorrect ? (
                                              <CheckCircle2 size={17} className="text-emerald-600" />
                                            ) : (
                                              <XCircle size={17} className="text-rose-600" />
                                            )}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                    {isSubmitted && (
                                      <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 text-xs space-y-1">
                                        <div className="flex items-center gap-2 flex-wrap">
                                          <span className="font-bold text-gray-700">Đáp án chuẩn:</span>
                                          <span className="font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                                            {q.primaryAnswer}
                                          </span>
                                        </div>
                                        <div className="text-gray-700">
                                          <strong className="text-gray-900">Trích dẫn Audio:</strong> "{q.evidence}"
                                        </div>
                                        <div className="text-gray-700 leading-relaxed">
                                          <strong className="text-gray-900">Giải thích:</strong> {q.explanation}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.type === 'bullets' && (
                    <div className="p-5 space-y-4">
                      {sec.items.map((item, bIdx) => {
                        const q = activeListeningPassage.questions.find(
                          (qItem) => qItem.id === item.questionId
                        );
                        if (!q) return null;
                        const val = answers[q.id] || '';
                        const isCorrect = isSubmitted && checkObjectiveQuestion(q);

                        return (
                          <div
                            key={bIdx}
                            id={`l-q-${q.id}`}
                            className={`p-4 rounded-xl border transition-all scroll-mt-28 ${
                              isSubmitted
                                ? isCorrect
                                  ? 'border-emerald-300 bg-emerald-50/20'
                                  : 'border-rose-300 bg-rose-50/20'
                                : 'border-gray-200 bg-slate-50/40'
                            }`}
                          >
                            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-800 leading-relaxed">
                              <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">
                                {q.number}
                              </span>
                              {item.before && <span className="font-medium">{item.before}</span>}
                              <div className="relative inline-block min-w-[190px] sm:min-w-[230px]">
                                <input
                                  type="text"
                                  disabled={isSubmitted}
                                  value={val}
                                  onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                                  placeholder={q.placeholder || `Câu (${q.number})...`}
                                  className={`w-full px-3.5 py-1.5 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 transition-all ${
                                    isSubmitted
                                      ? isCorrect
                                        ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                                        : 'bg-rose-50 border-rose-400 text-rose-950'
                                      : 'bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-100'
                                  }`}
                                />
                                {isSubmitted && (
                                  <span className="absolute right-2.5 top-2">
                                    {isCorrect ? (
                                      <CheckCircle2 size={16} className="text-emerald-600" />
                                    ) : (
                                      <XCircle size={16} className="text-rose-600" />
                                    )}
                                  </span>
                                )}
                              </div>
                              {item.after && <span className="font-medium">{item.after}</span>}
                            </div>

                            {isSubmitted && (
                              <div className="mt-3 p-3 rounded-xl bg-white border border-gray-200 text-xs space-y-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="font-bold text-gray-700">Đáp án chuẩn:</span>
                                  <span className="font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                                    {q.primaryAnswer}
                                  </span>
                                </div>
                                <div className="text-gray-700">
                                  <strong className="text-gray-900">Trích dẫn Audio:</strong> "{q.evidence}"
                                </div>
                                <div className="text-gray-700 leading-relaxed">
                                  <strong className="text-gray-900">Giải thích:</strong> {q.explanation}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Listening Bottom Stage Navigation (NO submit button here) */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-white rounded-2xl border border-gray-200 shadow-xs">
            <div className="text-xs text-gray-500 font-medium">
              {nextListeningPassage
                ? 'Đã nghe xong Part 1? Chuyển sang Listening Part 2.'
                : 'Đã hoàn thành phần Listening? Tiếp tục chuyển sang phần Reading.'}
            </div>
            {nextListeningPassage ? (
              <button
                type="button"
                onClick={() => {
                  setActiveListeningPartId(nextListeningPassage.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-sm cursor-pointer"
              >
                <span>Sang Listening {nextListeningPassage.shortTitle}</span>
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => goToStage('reading')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-container text-white font-bold text-xs sm:text-sm shadow-sm cursor-pointer"
              >
                <span>Chuyển sang phần Reading</span>
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* STAGE 2: READING (SPLIT SCREEN)                                       */}
      {/* ===================================================================== */}
      {activeStage === 'reading' && readingPassage && (
        <div className="max-w-[1540px] mx-auto px-4 sm:px-6 pt-5 space-y-4">
          {/* Header Banner */}
          <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold uppercase">
                  Phần 2 / 3 • Reading (30 minutes)
                </span>
                <span className="text-xs text-gray-500 font-semibold">
                  {readingQuestions.length} câu hỏi • Bôi đen văn bản để Tô màu / Ghi chú / Sao chép
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-gray-900">
                Reading Passage 1: {readingPassage.title}
              </h2>
            </div>

            {isSubmitted && (
              <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-black shrink-0">
                Điểm Reading: {readingScore} / {readingQuestions.length} câu đúng
              </div>
            )}
          </div>

          {/* Resizable Split Screen */}
          <div
            ref={readingSplitRef}
            className="flex flex-col lg:flex-row gap-4 lg:gap-0 h-auto lg:h-[calc(100vh-280px)] min-h-[580px] relative select-text"
          >
            {/* LEFT PANE: READING PASSAGE */}
            <div
              style={{
                width: isDesktop
                  ? `calc(${isNotesOpen ? Math.min(readingSplitPct, 52) : readingSplitPct}% - 6px)`
                  : '100%'
              }}
              className="bg-white rounded-3xl border border-gray-200/90 shadow-xs flex flex-col overflow-hidden relative shrink-0"
            >
              {/* Passage Toolbar */}
              <div className="p-3 border-b border-gray-100 bg-gray-50/70 flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <BookOpen size={15} className="text-primary" />
                  <span className="text-xs font-black text-gray-800">
                    {readingPassage.title}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsNotesOpen(!isNotesOpen)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 border cursor-pointer ${
                      isNotesOpen
                        ? 'bg-amber-100 text-amber-900 border-amber-300'
                        : 'bg-amber-50 text-amber-800 border-amber-200'
                    }`}
                  >
                    <StickyNote size={13} />
                    <span>{readingNotesList.length} Ghi chú</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleClearAnnotations}
                    className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                    title="Xóa tất cả tô màu và ghi chú"
                  >
                    <Trash2 size={14} />
                  </button>

                  <div className="flex items-center gap-1 pl-1 border-l border-gray-200">
                    {['sm', 'base', 'lg'].map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setFontSize(sz)}
                        className={`w-6 h-6 rounded-lg border text-xs font-bold cursor-pointer ${
                          fontSize === sz
                            ? 'bg-primary text-white border-primary'
                            : 'bg-white text-gray-600 border-gray-200'
                        }`}
                      >
                        {sz === 'sm' ? 'A-' : sz === 'base' ? 'A' : 'A+'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Passage Text */}
              <div
                ref={passageScrollContainerRef}
                className="flex-1 overflow-y-auto p-6 sm:p-7 space-y-4 text-justify relative"
              >
                <div className="flex items-center gap-1.5 text-[11px] text-gray-400 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100 select-none">
                  <Highlighter size={12} className="text-amber-500" />
                  <span>
                    Mẹo: Bôi đen chữ bất kỳ trong bài đọc để <strong>Tô màu</strong>, <strong>Ghi chú</strong> hoặc <strong>Sao chép</strong>
                  </span>
                </div>

                <div className="border-b border-gray-100 pb-3 select-none">
                  <span className="text-[11px] font-black uppercase tracking-wider text-primary">
                    Reading Passage 1
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-gray-900 mt-1">
                    {readingPassage.title}
                  </h3>
                  {readingPassage.subtitle && (
                    <p className="text-sm italic text-gray-600 mt-1">{readingPassage.subtitle}</p>
                  )}
                </div>

                <PassageRenderer
                  html={passageHtmls[readingPassage.id] || ''}
                  fontClass={fontClass}
                  onClick={handlePassageClick}
                  onMouseUp={handlePassageMouseUp}
                  containerRef={passageContainerRef}
                />
              </div>

              {/* Selection Popup */}
              {selectionPopup && (
                <div
                  id="combined-selection-popup"
                  onMouseDown={(e) => e.preventDefault()}
                  className="fixed z-50 bg-white rounded-2xl shadow-2xl border border-gray-200 p-1 flex items-center gap-1 select-none"
                  style={{
                    left: selectionPopup.x,
                    top: selectionPopup.y,
                    transform: 'translate(-50%, -120%)'
                  }}
                >
                  <button
                    type="button"
                    onClick={applyHighlight}
                    className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-yellow-50 rounded-xl text-xs font-bold text-gray-700 cursor-pointer"
                  >
                    <Highlighter size={14} className="text-amber-600" />
                    <span>Tô màu</span>
                  </button>
                  <div className="w-px h-4 bg-gray-200" />
                  <button
                    type="button"
                    onClick={applyNote}
                    className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-amber-50 rounded-xl text-xs font-bold text-gray-700 cursor-pointer"
                  >
                    <StickyNote size={14} className="text-amber-600" />
                    <span>Ghi chú</span>
                  </button>
                  <div className="w-px h-4 bg-gray-200" />
                  <button
                    type="button"
                    onClick={handleCopySelection}
                    className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-emerald-50 rounded-xl text-xs font-bold text-gray-700 cursor-pointer"
                  >
                    <Copy size={14} className="text-emerald-600" />
                    <span>Sao chép</span>
                  </button>
                </div>
              )}
            </div>

            {/* DRAGGABLE RESIZER */}
            <div
              role="separator"
              aria-orientation="vertical"
              title="Kéo để chỉnh độ rộng Bài đọc và Câu hỏi (Nhấp đúp để đặt lại)"
              onMouseDown={(e) => {
                e.preventDefault();
                setActiveDragTarget('reading');
              }}
              onDoubleClick={() => setReadingSplitPct(50)}
              className="hidden lg:flex w-3 items-center justify-center cursor-col-resize select-none shrink-0 group mx-0.5"
            >
              <div className="w-1 h-12 rounded-full bg-gray-300 group-hover:bg-primary transition-colors" />
            </div>

            {/* RIGHT PANE: READING QUESTIONS */}
            <div
              style={{
                width: isDesktop
                  ? `calc(${
                      isNotesOpen
                        ? Math.max(26, 78 - Math.min(readingSplitPct, 52))
                        : 100 - readingSplitPct
                    }% - 6px)`
                  : '100%'
              }}
              className="bg-white rounded-3xl border border-gray-200/90 shadow-xs flex flex-col overflow-hidden shrink-0"
            >
              <div className="p-3.5 border-b border-gray-100 bg-gray-50/70 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
                    <FileText size={15} />
                  </span>
                  <h3 className="text-xs sm:text-sm font-extrabold text-gray-900">
                    Questions 1–{readingQuestions.length} ({readingAnsweredCount}/{readingQuestions.length} đã điền)
                  </h3>
                </div>
              </div>

              <div ref={readingQuestionsScrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
                {readingQuestions.map((q) => {
                  const userVal = answers[q.id] || '';
                  const isTFNG = Array.isArray(q.options) && q.options.length > 0;
                  const isCorrect = isSubmitted && checkObjectiveQuestion(q);
                  const wc = countWords(userVal);
                  const maxW = q.maxWords || 3;
                  const isOverLimit = !isTFNG && wc > maxW;

                  return (
                    <React.Fragment key={q.id}>
                      {q.isSectionStart && q.sectionTitle && (
                        <div className="p-4 rounded-2xl bg-amber-50/90 border border-amber-200 text-xs sm:text-sm text-amber-950">
                          <div className="flex items-start gap-2">
                            <Info size={17} className="text-amber-700 shrink-0 mt-0.5" />
                            <div>
                              <h4 className="font-extrabold text-amber-900">{q.sectionTitle}</h4>
                              <p className="text-gray-800 font-medium mt-0.5">{q.sectionInstruction}</p>
                              {q.wordLimit && (
                                <p className="text-[11px] text-rose-700 font-black mt-1">
                                  Quy định: {q.wordLimit}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      <div
                        id={`r-q-${q.id}`}
                        className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                          isSubmitted
                            ? isCorrect
                              ? 'border-emerald-300 bg-emerald-50/30'
                              : 'border-rose-300 bg-rose-50/30'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-2.5">
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-7 h-7 rounded-xl font-black text-xs flex items-center justify-center shrink-0 ${
                                isSubmitted
                                  ? isCorrect
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-rose-500 text-white'
                                  : 'bg-primary text-white'
                              }`}
                            >
                              {q.number}
                            </span>
                            <span className="text-[11px] font-bold text-gray-400">
                              Question {q.number}
                            </span>
                          </div>
                          {isSubmitted && (
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-xs font-bold flex items-center gap-1 border ${
                                isCorrect
                                  ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                                  : 'bg-rose-100 text-rose-800 border-rose-200'
                              }`}
                            >
                              {isCorrect ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                              <span>{isCorrect ? 'Chính xác' : 'Chưa đúng'}</span>
                            </span>
                          )}
                        </div>

                        <p className="font-bold text-gray-900 text-sm sm:text-base mb-3 leading-snug">
                          {q.question}
                        </p>

                        {isTFNG ? (
                          <div className="grid grid-cols-3 gap-2">
                            {q.options.map((opt) => {
                              const selected =
                                (userVal || '').toUpperCase().trim() === opt.letter.toUpperCase();
                              const isCorrectOpt =
                                isSubmitted &&
                                q.primaryAnswer.toUpperCase() === opt.letter.toUpperCase();

                              let style =
                                'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100';
                              if (!isSubmitted && selected) {
                                style =
                                  'border-primary bg-primary text-white shadow-xs ring-2 ring-primary/20';
                              } else if (isSubmitted) {
                                if (isCorrectOpt) {
                                  style =
                                    'border-emerald-500 bg-emerald-100 text-emerald-900 font-black';
                                } else if (selected && !isCorrectOpt) {
                                  style =
                                    'border-rose-400 bg-rose-100 text-rose-900 line-through';
                                } else {
                                  style = 'border-gray-200 bg-gray-50 text-gray-400 opacity-60';
                                }
                              }

                              return (
                                <button
                                  key={opt.letter}
                                  type="button"
                                  disabled={isSubmitted}
                                  onClick={() =>
                                    handleAnswerChange(q.id, selected ? '' : opt.letter)
                                  }
                                  className={`py-2.5 px-2 rounded-xl border text-xs sm:text-sm font-extrabold text-center transition-all cursor-pointer ${style}`}
                                >
                                  {opt.letter}
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                disabled={isSubmitted}
                                value={userVal}
                                onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                                placeholder={q.placeholder || 'Nhập câu trả lời...'}
                                className={`flex-1 px-3.5 py-2.5 rounded-xl border text-sm font-semibold focus:outline-none transition-all ${
                                  isSubmitted
                                    ? isCorrect
                                      ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                                      : 'border-rose-300 bg-rose-50 text-rose-950'
                                    : isOverLimit
                                    ? 'border-amber-400 bg-amber-50/50 focus:ring-2 focus:ring-amber-200'
                                    : 'border-gray-300 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20'
                                }`}
                              />
                              {!isSubmitted && (
                                <button
                                  type="button"
                                  onClick={async () => {
                                    try {
                                      const clip = await navigator.clipboard.readText();
                                      if (clip) handleAnswerChange(q.id, clip.trim());
                                    } catch {
                                      // ignore
                                    }
                                  }}
                                  className="px-2.5 py-2.5 bg-gray-50 hover:bg-primary/5 hover:text-primary text-gray-500 rounded-xl border border-gray-200 text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
                                  title="Dán văn bản đã sao chép"
                                >
                                  <ClipboardPaste size={14} />
                                  <span className="hidden sm:inline">Dán</span>
                                </button>
                              )}
                            </div>
                            {!isSubmitted && (
                              <div className="flex justify-between text-[11px] text-gray-400 px-1">
                                <span>Tối đa: {maxW} từ</span>
                                <span className={isOverLimit ? 'text-rose-600 font-bold' : ''}>
                                  {wc} / {maxW} từ {isOverLimit && '(Vượt quá giới hạn!)'}
                                </span>
                              </div>
                            )}
                          </div>
                        )}

                        {/* POST-SUBMIT READING EXPLANATION & EVIDENCE */}
                        {isSubmitted && (
                          <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <div className="flex items-center gap-2 text-xs">
                                <span className="font-bold text-gray-600">Đáp án chuẩn:</span>
                                <span className="font-black text-emerald-900 bg-emerald-100 px-2.5 py-0.5 rounded-md border border-emerald-300">
                                  {q.primaryAnswer}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedExplanations((prev) => ({
                                    ...prev,
                                    [q.id]: prev[q.id] === false ? true : false
                                  }))
                                }
                                className="text-xs font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                              >
                                {expandedExplanations[q.id] === false ? (
                                  <Eye size={13} />
                                ) : (
                                  <EyeOff size={13} />
                                )}
                                <span>
                                  {expandedExplanations[q.id] === false
                                    ? 'Xem giải thích'
                                    : 'Thu gọn giải thích'}
                                </span>
                              </button>
                            </div>

                            {expandedExplanations[q.id] !== false && (
                              <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200/80 text-xs text-blue-950 space-y-2">
                                <div>
                                  <div className="flex items-center justify-between gap-2 mb-1">
                                    <span className="font-bold text-primary flex items-center gap-1">
                                      <Sparkles size={13} />
                                      <span>Dẫn chứng trong bài đọc (Evidence):</span>
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => handleLocateEvidence(q.evidence)}
                                      className="px-2 py-0.5 rounded-lg bg-white hover:bg-blue-100 text-primary border border-blue-200 font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                                    >
                                      <LocateFixed size={12} />
                                      <span>Định vị trong bài đọc</span>
                                    </button>
                                  </div>
                                  <blockquote className="italic text-gray-800 bg-white/85 p-2 rounded-lg border border-blue-100">
                                    "{q.evidence}"
                                  </blockquote>
                                </div>
                                <div className="text-gray-700 leading-relaxed pt-1 border-t border-blue-100">
                                  <strong className="text-gray-900">Giải thích chi tiết: </strong>
                                  <span>{q.explanation}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </React.Fragment>
                  );
                })}

                {/* Bottom of Reading Questions: Next Stage -> Writing (NO submit button here) */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => goToStage('listening')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-100 cursor-pointer"
                  >
                    <ArrowLeft size={14} />
                    <span>Quay lại Listening</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => goToStage('writing')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-container text-white text-xs sm:text-sm font-black shadow-sm cursor-pointer"
                  >
                    <span>Chuyển sang phần Writing</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>

            {/* OPTIONAL 3RD COLUMN: NOTES */}
            {isNotesOpen && (
              <div
                style={{ width: isDesktop ? '22%' : '100%' }}
                className="lg:ml-2 bg-white rounded-3xl border border-gray-200 shadow-xs flex flex-col overflow-hidden shrink-0"
              >
                <div className="p-3.5 border-b border-gray-100 bg-amber-50/70 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <StickyNote size={15} className="text-amber-700" />
                    <span className="text-xs font-extrabold text-gray-900">
                      Ghi chú ({readingNotesList.length})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsNotesOpen(false)}
                    className="p-1 text-gray-400 hover:text-gray-700 rounded-lg cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                </div>

                <div className="p-4 flex-1 overflow-y-auto space-y-3">
                  {activeNoteId && notes[activeNoteId] ? (
                    <div className="space-y-3">
                      <blockquote className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-xs italic text-gray-800">
                        "{notes[activeNoteId].text}"
                      </blockquote>
                      <textarea
                        rows={6}
                        value={draftNoteContent}
                        onChange={(e) => setDraftNoteContent(e.target.value)}
                        placeholder="Nhập ghi chú..."
                        className="w-full p-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-primary"
                      />
                      <div className="flex justify-between">
                        <button
                          type="button"
                          onClick={() => handleDeleteNote(activeNoteId)}
                          className="text-xs font-bold text-rose-600 cursor-pointer"
                        >
                          Xóa
                        </button>
                        <button
                          type="button"
                          onClick={handleSaveNoteContent}
                          className="px-3 py-1.5 bg-primary text-white text-xs font-bold rounded-lg cursor-pointer"
                        >
                          Lưu ghi chú
                        </button>
                      </div>
                    </div>
                  ) : readingNotesList.length === 0 ? (
                    <p className="text-xs text-gray-400 text-center py-6">
                      Bôi đen đoạn chữ trong bài đọc rồi chọn Ghi chú.
                    </p>
                  ) : (
                    readingNotesList.map((n) => (
                      <div
                        key={n.id}
                        className="p-3 rounded-xl border border-amber-200 bg-amber-50/50 space-y-1.5 text-xs"
                      >
                        <div className="font-bold text-amber-950 italic line-clamp-2 flex items-start gap-1">
                          <Quote size={12} className="shrink-0 mt-0.5 text-amber-600" />
                          <span>"{n.text}"</span>
                        </div>
                        {n.content && <p className="text-gray-700 bg-white p-2 rounded-lg">{n.content}</p>}
                        <div className="flex justify-between pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveNoteId(n.id);
                              setDraftNoteContent(n.content || '');
                            }}
                            className="text-primary font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Edit3 size={12} />
                            <span>Sửa</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteNote(n.id)}
                            className="text-gray-400 hover:text-rose-600 font-semibold cursor-pointer"
                          >
                            Xóa
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* STAGE 3: WRITING (2-COLUMN SPLIT SCREEN + FINAL SUBMIT & RESULT)      */}
      {/* ===================================================================== */}
      {activeStage === 'writing' && writingTask && (
        <div className="max-w-[1540px] mx-auto px-4 sm:px-6 pt-5 space-y-4">
          {/* Header Banner */}
          <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-md bg-purple-50 text-purple-800 border border-purple-200 text-xs font-bold uppercase">
                  Phần 3 / 3 • Writing ({writingTask.duration})
                </span>
                <span className="text-xs text-gray-500 font-semibold">
                  Màn hình cuối • Nhấn Nộp bài sau khi hoàn thành để lưu bài viết & xem kết quả toàn bài
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-gray-900">
                {writingTask.title}
              </h2>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-gray-200 text-xs font-bold text-gray-700">
                Số từ đã viết: <span className="text-primary font-black">{writingWordCount} từ</span>
              </div>
              {isSubmitted && (
                <button
                  type="button"
                  onClick={() => setShowResultsModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-sm cursor-pointer"
                >
                  <Trophy size={15} />
                  <span>Xem kết quả</span>
                </button>
              )}
            </div>
          </div>

          {/* 2-COLUMN SPLIT SCREEN FOR WRITING */}
          <div
            ref={writingSplitRef}
            className="flex flex-col lg:flex-row gap-4 lg:gap-0 h-auto lg:h-[calc(100vh-280px)] min-h-[560px] relative"
          >
            {/* LEFT COLUMN: PROMPT & MAP IMAGE */}
            <div
              style={{ width: isDesktop ? `calc(${writingSplitPct}% - 6px)` : '100%' }}
              className="bg-white rounded-3xl border border-gray-200/90 shadow-xs flex flex-col overflow-hidden shrink-0"
            >
              <div className="p-4 border-b border-gray-100 bg-gray-50/70 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <PenTool size={16} className="text-primary" />
                  <h3 className="text-xs sm:text-sm font-black text-gray-900 uppercase tracking-wide">
                    Đề bài Writing Task 1
                  </h3>
                </div>
                <span className="text-xs font-semibold text-gray-500 flex items-center gap-1">
                  <Clock size={13} />
                  <span>{writingTask.duration}</span>
                </span>
              </div>

              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 text-sm sm:text-base text-gray-900 font-semibold leading-relaxed whitespace-pre-line">
                  {writingTask.prompt}
                </div>

                <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-xs font-bold text-gray-500">
                      Biểu đồ / Bản đồ minh họa (Science Park: 2008 & Today)
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowImageZoomModal(true)}
                      className="text-xs font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <ZoomIn size={14} />
                      <span>Phóng to ảnh</span>
                    </button>
                  </div>
                  <img
                    src={writingTask.imageSrc}
                    alt={writingTask.imageAlt}
                    onClick={() => setShowImageZoomModal(true)}
                    className="w-full h-auto rounded-xl border border-gray-100 cursor-zoom-in object-contain"
                  />
                </div>
              </div>
            </div>

            {/* DRAGGABLE RESIZER */}
            <div
              role="separator"
              aria-orientation="vertical"
              title="Kéo để chỉnh độ rộng Đề bài và Khung viết (Nhấp đúp để đặt lại)"
              onMouseDown={(e) => {
                e.preventDefault();
                setActiveDragTarget('writing');
              }}
              onDoubleClick={() => setWritingSplitPct(48)}
              className="hidden lg:flex w-3 items-center justify-center cursor-col-resize select-none shrink-0 group mx-0.5"
            >
              <div className="w-1 h-12 rounded-full bg-gray-300 group-hover:bg-primary transition-colors" />
            </div>

            {/* RIGHT COLUMN: STUDENT ESSAY EDITOR & FINAL SUBMIT */}
            <div
              style={{ width: isDesktop ? `calc(${100 - writingSplitPct}% - 6px)` : '100%' }}
              className="bg-white rounded-3xl border border-gray-200/90 shadow-xs flex flex-col overflow-hidden shrink-0"
            >
              <div className="p-4 border-b border-gray-100 bg-gray-50/70 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FileText size={16} className="text-emerald-700" />
                  <h3 className="text-xs sm:text-sm font-black text-gray-900">
                    Bài viết của học sinh (Writing Answer)
                  </h3>
                </div>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                    writingWordCount >= (writingTask.recommendedMinWords || 150)
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-gray-100 text-gray-700 border-gray-200'
                  }`}
                >
                  {writingWordCount} từ (Khuyến nghị ≥ {writingTask.recommendedMinWords || 150} từ)
                </span>
              </div>

              <div className="flex-1 p-5 flex flex-col gap-4 overflow-y-auto">
                <textarea
                  disabled={isSubmitted}
                  value={writingEssay}
                  onChange={(e) => handleAnswerChange(writingKey, e.target.value)}
                  placeholder="Viết bài Writing Task 1 của bạn vào đây... (Ví dụ: The two maps illustrate the layout of a science park in 2008 and the developments that have taken place up to the present day...)"
                  className={`w-full flex-1 min-h-[300px] p-4 sm:p-5 rounded-2xl border text-sm sm:text-[15.5px] leading-relaxed focus:outline-none transition-all resize-y ${
                    isSubmitted
                      ? 'bg-slate-50 border-emerald-300 text-gray-900'
                      : 'bg-white border-gray-300 focus:border-primary focus:ring-4 focus:ring-primary/10 text-gray-900'
                  }`}
                />

                {/* Post-submission confirmation banner inside Writing pane */}
                {isSubmitted && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2 text-emerald-900 font-black text-sm">
                        <CheckCircle2 size={18} className="text-emerald-600" />
                        <span>Đã nộp toàn bộ bài Test (Listening + Reading + Writing)!</span>
                      </div>
                      <span className="text-xs font-bold text-emerald-800 bg-white px-2.5 py-1 rounded-lg border border-emerald-200">
                        Listening: {listeningScore}/{listeningQuestions.length} • Reading: {readingScore}/{readingQuestions.length} • Writing: {writingWordCount} từ
                      </span>
                    </div>
                    <p className="text-xs text-emerald-800">
                      {submissionStatus === 'submitting'
                        ? '⏳ Đang gửi điểm trắc nghiệm và bài viết Writing về cho giáo viên...'
                        : submissionStatus === 'error'
                        ? '⚠️ Đã lưu kết quả và bài viết trên thiết bị.'
                        : `✅ Đã gửi bảng điểm và toàn bộ bài viết (${student.name} - ${student.className}) cho giáo viên thành công!`}
                    </p>
                  </div>
                )}

                {/* Final Submit & View Result Action Bar (ONLY shown on Writing screen) */}
                <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => goToStage('reading')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold cursor-pointer"
                  >
                    <ArrowLeft size={14} />
                    <span>Quay lại Reading</span>
                  </button>

                  {!isSubmitted ? (
                    <button
                      type="button"
                      onClick={handleSubmitFinal}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-black shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
                    >
                      <Send size={16} />
                      <span>Nộp bài & Xem kết quả</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => setShowResultsModal(true)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-black shadow-sm cursor-pointer"
                      >
                        <Trophy size={16} />
                        <span>Xem kết quả</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleRetake}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold cursor-pointer"
                      >
                        <RotateCcw size={15} />
                        <span>Làm lại bài test</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* FIXED BOTTOM BAR (Stage Navigation; Submit/Result ONLY on Writing)    */}
      {/* ===================================================================== */}
      <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-gray-200 py-2.5 px-3 sm:px-6 z-40 shadow-2xl select-none">
        <div className="max-w-[1540px] mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Left: Question Palette for active stage */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full sm:max-w-[65%]">
            {activeStage === 'listening' && (
              <>
                <span className="text-[11px] font-black uppercase text-blue-700 shrink-0 mr-1">
                  Listening:
                </span>
                {listeningQuestions.map((q) => {
                  const isAns = (answers[q.id] || '').trim() !== '';
                  const isCorrect = isSubmitted && checkObjectiveQuestion(q);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        const scrollToListeningQ = () => {
                          const el = document.getElementById(`l-q-${q.id}`);
                          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        };
                        if (q.passageId !== activeListeningPartId) {
                          setActiveListeningPartId(q.passageId);
                          setTimeout(scrollToListeningQ, 80);
                        } else {
                          scrollToListeningQ();
                        }
                      }}
                      className={`w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 cursor-pointer transition-all ${
                        isSubmitted
                          ? isCorrect
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : isAns
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                      title={`Listening Q${q.number}`}
                    >
                      {q.number}
                    </button>
                  );
                })}
              </>
            )}

            {activeStage === 'reading' && (
              <>
                <span className="text-[11px] font-black uppercase text-emerald-700 shrink-0 mr-1">
                  Reading:
                </span>
                {readingQuestions.map((q) => {
                  const isAns = (answers[q.id] || '').trim() !== '';
                  const isCorrect = isSubmitted && checkObjectiveQuestion(q);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        const el = document.getElementById(`r-q-${q.id}`);
                        if (!el) return;
                        if (isDesktop && readingQuestionsScrollRef.current) {
                          scrollChildIntoContainer(readingQuestionsScrollRef.current, el, 'center');
                        } else {
                          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }
                      }}
                      className={`w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center shrink-0 cursor-pointer transition-all ${
                        isSubmitted
                          ? isCorrect
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : isAns
                          ? 'bg-emerald-600 text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                      title={`Reading Q${q.number}`}
                    >
                      {q.number}
                    </button>
                  );
                })}
              </>
            )}

            {activeStage === 'writing' && (
              <div className="flex items-center gap-2 text-xs font-bold text-gray-700">
                <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-800 border border-purple-200">
                  Màn hình cuối: Writing Task 1
                </span>
                <span>
                  Listening: {listeningAnsweredCount}/{listeningQuestions.length} • Reading: {readingAnsweredCount}/{readingQuestions.length} • Writing: {writingWordCount} từ
                </span>
              </div>
            )}
          </div>

          {/* Right: Contextual Action Buttons */}
          <div className="flex items-center gap-2 shrink-0 ml-auto">
            {activeStage === 'listening' && (
              nextListeningPassage ? (
                <button
                  type="button"
                  onClick={() => {
                    setActiveListeningPartId(nextListeningPassage.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <span>Sang {nextListeningPassage.shortTitle}</span>
                  <ArrowRight size={15} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => goToStage('reading')}
                  className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-container text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <span>Sang phần Reading</span>
                  <ArrowRight size={15} />
                </button>
              )
            )}

            {activeStage === 'reading' && (
              <button
                type="button"
                onClick={() => goToStage('writing')}
                className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-container text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <span>Sang phần Writing</span>
                <ArrowRight size={15} />
              </button>
            )}

            {/* Submit & View Results ONLY rendered on final Writing stage */}
            {isOnFinalWritingStage &&
              (!isSubmitted ? (
                <button
                  type="button"
                  onClick={handleSubmitFinal}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-black shadow-md flex items-center gap-1.5 cursor-pointer"
                >
                  <Send size={15} />
                  <span>Nộp bài</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowResultsModal(true)}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-black shadow-md flex items-center gap-1.5 cursor-pointer"
                >
                  <Trophy size={15} />
                  <span>Xem kết quả ({totalObjectiveScore}/{totalObjectiveQuestions})</span>
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* IMAGE ZOOM LIGHTBOX MODAL (Writing Task 1 Map)                        */}
      {/* ===================================================================== */}
      {showImageZoomModal && writingTask && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowImageZoomModal(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-5xl w-full p-4 sm:p-6 shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h4 className="font-black text-gray-900 text-sm sm:text-base">
                {writingTask.imageAlt}
              </h4>
              <button
                type="button"
                onClick={() => setShowImageZoomModal(false)}
                className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={writingTask.imageSrc}
              alt={writingTask.imageAlt}
              className="w-full max-h-[80vh] object-contain rounded-xl border border-gray-100"
            />
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* FINAL RESULTS SUMMARY MODAL (Triggered from Writing screen)           */}
      {/* ===================================================================== */}
      {showResultsModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-5 my-8 animate-pop-in">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Trophy size={26} />
                </div>
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-primary">
                    Kết quả tổng hợp bài kiểm tra
                  </span>
                  <h3 className="text-xl font-black text-gray-900">
                    {test.title}
                  </h3>
                  <p className="text-xs text-gray-500">
                    Học sinh: <strong>{student.name}</strong> • Lớp: <strong>{student.className}</strong>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowResultsModal(false)}
                className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Score Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-center">
                <div className="text-xs font-bold text-blue-700 uppercase mb-1">Listening</div>
                <div className="text-2xl font-black text-blue-950">
                  {listeningScore} / {listeningQuestions.length}
                </div>
                <div className="text-[11px] text-blue-700 font-semibold mt-0.5">
                  {Math.round((listeningScore / (listeningQuestions.length || 1)) * 100)}%
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                <div className="text-xs font-bold text-emerald-700 uppercase mb-1">Reading</div>
                <div className="text-2xl font-black text-emerald-950">
                  {readingScore} / {readingQuestions.length}
                </div>
                <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                  {Math.round((readingScore / (readingQuestions.length || 1)) * 100)}%
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 text-center">
                <div className="text-xs font-bold text-purple-700 uppercase mb-1">Writing Task 1</div>
                <div className="text-2xl font-black text-purple-950">
                  {writingWordCount} từ
                </div>
                <div className="text-[11px] text-purple-700 font-semibold mt-0.5">
                  Đã lưu & gửi giáo viên
                </div>
              </div>
            </div>

            {/* Total Objective Banner */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex items-center justify-between gap-4">
              <div>
                <div className="text-xs text-blue-200 font-bold uppercase">
                  Tổng điểm Listening + Reading
                </div>
                <div className="text-2xl font-black">
                  {totalObjectiveScore} / {totalObjectiveQuestions} câu ({overallPercentage}%)
                </div>
              </div>
              <span className="px-3 py-1 rounded-xl bg-white/15 text-xs font-bold border border-white/20">
                {submissionStatus === 'submitting'
                  ? '⏳ Đang gửi giáo viên...'
                  : submissionStatus === 'error'
                  ? '✅ Đã lưu trên máy'
                  : '✅ Đã gửi giáo viên'}
              </span>
            </div>

            {/* Submitted Writing Preview */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold text-gray-700">
                <span>Bài viết Writing Task 1 đã nộp:</span>
                <span className="text-gray-500">{writingWordCount} từ</span>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-gray-200 text-xs sm:text-sm text-gray-800 whitespace-pre-wrap max-h-48 overflow-y-auto leading-relaxed">
                {writingEssay.trim() || '(Học sinh chưa nhập nội dung bài viết)'}
              </div>
            </div>

            {/* Navigation Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowResultsModal(false);
                    goToStage('listening');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold cursor-pointer"
                >
                  Xem đáp án & Tapescript Listening
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowResultsModal(false);
                    goToStage('reading');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold cursor-pointer"
                >
                  Xem đáp án & Dẫn chứng Reading
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowResultsModal(false)}
                className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STUDENT INFO MODAL */}
      <StudentRequiredModal
        isOpen={showStudentModal}
        allowClose={false}
        defaultLevel={test?.level || test?.title || ''}
        onClose={() => {
          if (student.name && student.className) {
            setShowStudentModal(false);
          }
        }}
        onConfirm={(updated) => {
          setStudent(updated);
          setShowStudentModal(false);
        }}
        title={mode === 'practice' ? 'Thông tin luyện tập (Practice)' : 'Thông tin học sinh (Homework)'}
        subtitle="Vui lòng xác nhận Họ tên và Mã lớp trước khi làm bài để kết quả được lưu và gửi đến giáo viên."
      />
    </div>
  );
}
