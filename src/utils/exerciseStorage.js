// Utilities for versioning and validating exercise progress stored in localStorage.
// Prevents stale answers, graded passage badges, and submission history from bleeding
// into exercises whose content was replaced or updated under the same ID.

export const LEGACY_REPLACED_KEYS = new Set([
  'dream_hw_intermediate-reading-8',
  'dream_hw_pre-ielts-reading-1',
  'dream_hw_pre-ielts-reading-3',
  'dream_practice_intermediate-reading-8',
  'dream_practice_pre-ielts-reading-3',
  'dream_practice_pre-ielts-reading-1',
]);

function safeParseJSON(raw, fallback) {
  if (!raw || typeof raw !== 'string') return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function fnv1aHex(input) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

function collectPreIeltsListeningItems(ex) {
  const items = [];
  if (Array.isArray(ex.fields)) items.push(...ex.fields);
  if (Array.isArray(ex.matchingPairs)) items.push(...ex.matchingPairs);
  if (Array.isArray(ex.items)) items.push(...ex.items);
  if (Array.isArray(ex.questions)) items.push(...ex.questions);
  if (Array.isArray(ex.tableRows)) {
    items.push(...ex.tableRows.filter((row) => row && row.isInput));
  }
  if (Array.isArray(ex.part1?.fields)) items.push(...ex.part1.fields);
  if (Array.isArray(ex.part2?.questions)) items.push(...ex.part2.questions);
  return items;
}

export function getExerciseStructure(exercise) {
  const validQuestionIds = new Set();
  const groupQuestionMap = new Map();
  const passageIds = [];
  let totalQuestions = 0;

  if (!exercise || typeof exercise !== 'object') {
    if (exercise.writingTask?.id) {
    validQuestionIds.add(exercise.writingTask.id);
  }

  return { totalQuestions, validQuestionIds, groupQuestionMap, passageIds };
  }

  if (Array.isArray(exercise.passages) && exercise.passages.length > 0) {
    exercise.passages.forEach((passage) => {
      const pId = passage?.id;
      if (pId) {
        passageIds.push(pId);
        if (!groupQuestionMap.has(pId)) {
          groupQuestionMap.set(pId, new Set());
        }
      }
      if (Array.isArray(passage?.parts)) {
        passage.parts.forEach((part) => {
          if (part?.id && !groupQuestionMap.has(part.id)) {
            groupQuestionMap.set(part.id, new Set());
          }
        });
      }
      (passage?.questions || []).forEach((q) => {
        if (!q?.id) return;
        totalQuestions += 1;
        validQuestionIds.add(q.id);
        const groupKey = q.partId || pId || 'general';
        if (!groupQuestionMap.has(groupKey)) {
          groupQuestionMap.set(groupKey, new Set());
        }
        groupQuestionMap.get(groupKey).add(q.id);
      });
    });
  } else if (Array.isArray(exercise.questions) && exercise.questions.length > 0) {
    exercise.questions.forEach((q) => {
      if (!q?.id) return;
      totalQuestions += 1;
      validQuestionIds.add(q.id);
      const groupKey = q.partId || q.passageId || 'general';
      if (!groupQuestionMap.has(groupKey)) {
        groupQuestionMap.set(groupKey, new Set());
      }
      groupQuestionMap.get(groupKey).add(q.id);
    });
  } else if (Array.isArray(exercise.exercises) && exercise.exercises.length > 0) {
    exercise.exercises.forEach((ex) => {
      const exId = ex?.id || 'general';
      if (!groupQuestionMap.has(exId)) {
        groupQuestionMap.set(exId, new Set());
      }
      collectPreIeltsListeningItems(ex).forEach((item) => {
        if (!item?.id) return;
        totalQuestions += 1;
        validQuestionIds.add(item.id);
        groupQuestionMap.get(exId).add(item.id);
      });
    });
  }

  if (exercise.writingTask?.id) {
    validQuestionIds.add(exercise.writingTask.id);
  }

  return { totalQuestions, validQuestionIds, groupQuestionMap, passageIds };
}

export function computeExerciseContentVersion(exercise) {
  if (!exercise || typeof exercise !== 'object') return 'v1_0_00000000';

  const { totalQuestions } = getExerciseStructure(exercise);
  const fingerprint = {
    sv: exercise.storageVersion || 1,
    id: exercise.id || '',
    passages: Array.isArray(exercise.passages)
      ? exercise.passages.map((p) => ({
          id: p?.id || '',
          title: p?.title || '',
          questions: (p?.questions || []).map((q) => ({
            id: q?.id || '',
            n: q?.number ?? '',
            q: q?.question || q?.prompt || q?.text || '',
            a: q?.primaryAnswer ?? q?.answer ?? '',
          })),
        }))
      : undefined,
    questions:
      !Array.isArray(exercise.passages) && Array.isArray(exercise.questions)
        ? exercise.questions.map((q) => ({
            id: q?.id || '',
            n: q?.number ?? '',
            q: q?.question || q?.prompt || q?.text || '',
            a: q?.primaryAnswer ?? q?.answer ?? '',
          }))
        : undefined,
    exercises: Array.isArray(exercise.exercises)
      ? exercise.exercises.map((ex) => ({
          id: ex?.id || '',
          title: ex?.title || '',
          items: collectPreIeltsListeningItems(ex).map((item) => ({
            id: item?.id || '',
            a: item?.acceptedAnswers || item?.correctKey || item?.correctWord || '',
          })),
        }))
      : undefined,
    writingTask: exercise.writingTask
      ? {
          id: exercise.writingTask.id || '',
          title: exercise.writingTask.title || '',
        }
      : undefined,
  };

  const countForTag = totalQuestions || exercise.totalQuestions || 0;
  return `v${exercise.storageVersion || 1}_${countForTag}_${fnv1aHex(JSON.stringify(fingerprint))}`;
}

export function getStorageInstance() {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function clearExerciseStorage({
  exercise,
  storagePrefix,
  historyKey,
  gradedKeySuffix = '_graded_passages',
  clearHistory = true,
  keepMetaVersion = null,
}) {
  const storage = getStorageInstance();
  const id = exercise?.id;
  if (!storage || !id) return;

  try {
    storage.removeItem(`${storagePrefix}${id}_draft`);
    storage.removeItem(`${storagePrefix}${id}${gradedKeySuffix}`);
    storage.removeItem(`${storagePrefix}${id}_graded_passages`);
    storage.removeItem(`${storagePrefix}${id}_graded_exercises`);
    storage.removeItem(`${storagePrefix}${id}_notes`);
    storage.removeItem(`${storagePrefix}${id}_circled`);

    const candidatePassageIds = new Set([
      ...(Array.isArray(exercise?.passages) ? exercise.passages.map((p) => p?.id).filter(Boolean) : []),
      'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8',
    ]);
    candidatePassageIds.forEach((pId) => {
      storage.removeItem(`${storagePrefix}${id}_${pId}_html`);
    });

    const prefixMatch = `${storagePrefix}${id}_`;
    if (typeof storage.length === 'number' && typeof storage.key === 'function') {
      const keysToRemove = [];
      for (let i = 0; i < storage.length; i += 1) {
        const k = storage.key(i);
        if (k && k.startsWith(prefixMatch)) {
          keysToRemove.push(k);
        }
      }
      keysToRemove.forEach((k) => storage.removeItem(k));
    }

    if (clearHistory && historyKey) {
      const historyObj = safeParseJSON(storage.getItem(historyKey), {});
      if (Object.prototype.hasOwnProperty.call(historyObj, id)) {
        delete historyObj[id];
        storage.setItem(historyKey, JSON.stringify(historyObj));
      }
    }

    if (keepMetaVersion) {
      storage.setItem(`${storagePrefix}${id}_meta`, JSON.stringify({ version: keepMetaVersion }));
    } else {
      storage.removeItem(`${storagePrefix}${id}_meta`);
    }
  } catch (err) {
    console.error('Failed to clear exercise storage:', err);
  }
}

export function saveExerciseMeta(storagePrefix, id, contentVersion) {
  const storage = getStorageInstance();
  if (!storage || !id || !contentVersion) return;
  try {
    storage.setItem(`${storagePrefix}${id}_meta`, JSON.stringify({ version: contentVersion }));
  } catch (err) {
    console.error('Failed to save exercise meta:', err);
  }
}

export function saveExerciseDraft({ storagePrefix, id, answers, contentVersion }) {
  const storage = getStorageInstance();
  if (!storage || !id) return;
  try {
    storage.setItem(`${storagePrefix}${id}_draft`, JSON.stringify(answers || {}));
    saveExerciseMeta(storagePrefix, id, contentVersion);
  } catch (err) {
    console.error('Failed to save exercise draft:', err);
  }
}

export function saveExerciseGraded({
  storagePrefix,
  id,
  suffix = '_graded_passages',
  gradedMap,
  contentVersion,
}) {
  const storage = getStorageInstance();
  if (!storage || !id) return;
  try {
    const stamped = {};
    Object.entries(gradedMap || {}).forEach(([k, val]) => {
      if (val && typeof val === 'object') {
        stamped[k] = contentVersion ? { ...val, version: contentVersion } : val;
      }
    });
    storage.setItem(`${storagePrefix}${id}${suffix}`, JSON.stringify(stamped));
    saveExerciseMeta(storagePrefix, id, contentVersion);
  } catch (err) {
    console.error('Failed to save graded state:', err);
  }
}

export function saveExerciseHistory({ historyKey, storagePrefix, id, entry, contentVersion }) {
  const storage = getStorageInstance();
  if (!storage || !historyKey || !id) return;
  try {
    const historyObj = safeParseJSON(storage.getItem(historyKey), {});
    historyObj[id] = contentVersion ? { ...entry, version: contentVersion } : entry;
    storage.setItem(historyKey, JSON.stringify(historyObj));
    if (storagePrefix) {
      saveExerciseMeta(storagePrefix, id, contentVersion);
    }
  } catch (err) {
    console.error('Failed to save exercise history:', err);
  }
}

export function saveExerciseNotes({ storagePrefix, id, notes, contentVersion }) {
  const storage = getStorageInstance();
  if (!storage || !id) return;
  try {
    storage.setItem(`${storagePrefix}${id}_notes`, JSON.stringify(notes || {}));
    saveExerciseMeta(storagePrefix, id, contentVersion);
  } catch (err) {
    console.error('Failed to save exercise notes:', err);
  }
}

export function saveExerciseCircled({ storagePrefix, id, circledNumbers, contentVersion }) {
  const storage = getStorageInstance();
  if (!storage || !id) return;
  try {
    storage.setItem(`${storagePrefix}${id}_circled`, JSON.stringify(circledNumbers || []));
    saveExerciseMeta(storagePrefix, id, contentVersion);
  } catch (err) {
    console.error('Failed to save circled numbers:', err);
  }
}

export function saveExercisePassageHtml({ storagePrefix, id, passageId, html, contentVersion }) {
  const storage = getStorageInstance();
  if (!storage || !id || !passageId) return;
  try {
    storage.setItem(`${storagePrefix}${id}_${passageId}_html`, html);
    saveExerciseMeta(storagePrefix, id, contentVersion);
  } catch (err) {
    console.error('Failed to save passage HTML:', err);
  }
}

export function validateAndLoadExerciseStorage({
  exercise,
  storagePrefix,
  historyKey,
  gradedKeySuffix = '_graded_passages',
  includeHtmls = false,
  cleanHtmlFn = null,
  expectedTotalQuestions = null,
}) {
  const contentVersion = computeExerciseContentVersion(exercise);
  const emptyResult = {
    contentVersion,
    answers: {},
    gradedMap: {},
    notes: {},
    circled: [],
    isSubmitted: false,
    htmls: {},
  };

  const storage = getStorageInstance();
  const id = exercise?.id;
  if (!storage || !id) return emptyResult;

  const { totalQuestions, validQuestionIds, groupQuestionMap, passageIds } = getExerciseStructure(exercise);
  const metaKey = `${storagePrefix}${id}_meta`;
  const draftKey = `${storagePrefix}${id}_draft`;
  const gradedKey = `${storagePrefix}${id}${gradedKeySuffix}`;
  const notesKey = `${storagePrefix}${id}_notes`;
  const circledKey = `${storagePrefix}${id}_circled`;

  const meta = safeParseJSON(storage.getItem(metaKey), null);
  const requiresVersioned =
    Boolean(exercise?.requireVersionedStorage) || LEGACY_REPLACED_KEYS.has(`${storagePrefix}${id}`);

  // 1. Version mismatch against previously stamped storage -> wipe everything cleanly
  if (meta?.version && meta.version !== contentVersion) {
    clearExerciseStorage({
      exercise,
      storagePrefix,
      historyKey,
      gradedKeySuffix,
      clearHistory: true,
      keepMetaVersion: contentVersion,
    });
    return emptyResult;
  }

  const rawHistoryObj = historyKey ? safeParseJSON(storage.getItem(historyKey), {}) : {};
  const historyEntry = rawHistoryObj[id];

  // 2. Unversioned legacy data on an exercise known to have replaced content -> wipe cleanly
  if (!meta?.version && requiresVersioned) {
    const hasLegacyHtml = passageIds.some((pId) => Boolean(storage.getItem(`${storagePrefix}${id}_${pId}_html`)));
    const hasAnyLegacy = Boolean(
      storage.getItem(draftKey) ||
      storage.getItem(gradedKey) ||
      storage.getItem(notesKey) ||
      storage.getItem(circledKey) ||
      hasLegacyHtml ||
      historyEntry
    );
    if (hasAnyLegacy) {
      clearExerciseStorage({
        exercise,
        storagePrefix,
        historyKey,
        gradedKeySuffix,
        clearHistory: true,
        keepMetaVersion: contentVersion,
      });
      return emptyResult;
    }
  }

  // 3. History entry mismatch (version or totalQuestions) -> wipe everything cleanly
  const effectiveTotalQuestions =
    typeof expectedTotalQuestions === 'number' && expectedTotalQuestions > 0
      ? expectedTotalQuestions
      : totalQuestions;
  if (historyEntry) {
    const versionMismatch = Boolean(historyEntry.version && historyEntry.version !== contentVersion);
    const totalMismatch =
      !historyEntry.version &&
      typeof historyEntry.total === 'number' &&
      effectiveTotalQuestions > 0 &&
      historyEntry.total !== effectiveTotalQuestions;

    if (versionMismatch || totalMismatch) {
      clearExerciseStorage({
        exercise,
        storagePrefix,
        historyKey,
        gradedKeySuffix,
        clearHistory: true,
        keepMetaVersion: contentVersion,
      });
      return emptyResult;
    }
  }

  // 4. Filter draft answers to valid question IDs of current exercise
  const rawDraft = safeParseJSON(storage.getItem(draftKey), {});
  let answers = {};
  let draftChanged = false;
  Object.entries(rawDraft).forEach(([qId, val]) => {
    if (validQuestionIds.size === 0 || validQuestionIds.has(qId)) {
      answers[qId] = val;
    } else {
      draftChanged = true;
    }
  });

  // Fallback for SchoolPracticeView legacy history that embeds answers directly in historyObj[id].answers
  let isSubmitted = Boolean(historyEntry);
  if (historyEntry?.answers && typeof historyEntry.answers === 'object' && Object.keys(answers).length === 0) {
    const validHistAnswers = {};
    Object.entries(historyEntry.answers).forEach(([qId, val]) => {
      if (validQuestionIds.size === 0 || validQuestionIds.has(qId)) {
        validHistAnswers[qId] = val;
      }
    });
    if (Object.keys(validHistAnswers).length > 0) {
      answers = validHistAnswers;
    } else if (Object.keys(historyEntry.answers).length > 0) {
      // Every answer inside historyEntry belonged to old question IDs -> stale history
      clearExerciseStorage({
        exercise,
        storagePrefix,
        historyKey,
        gradedKeySuffix,
        clearHistory: true,
        keepMetaVersion: contentVersion,
      });
      return emptyResult;
    }
  }

  if (draftChanged) {
    try {
      if (Object.keys(answers).length > 0) {
        storage.setItem(draftKey, JSON.stringify(answers));
      } else {
        storage.removeItem(draftKey);
      }
    } catch (err) {
      console.error(err);
    }
  }

  // 5. Validate per-passage / per-exercise graded entries
  const rawGraded = safeParseJSON(storage.getItem(gradedKey), {});
  const gradedMap = {};
  let gradedChanged = false;

  Object.entries(rawGraded).forEach(([groupKey, entry]) => {
    if (!entry || typeof entry !== 'object') {
      gradedChanged = true;
      return;
    }
    const qIdSet = groupQuestionMap.get(groupKey);
    if (!qIdSet || qIdSet.size === 0) {
      gradedChanged = true;
      return;
    }
    if (entry.version && entry.version !== contentVersion) {
      gradedChanged = true;
      return;
    }
    if (typeof entry.total === 'number' && entry.total !== qIdSet.size) {
      gradedChanged = true;
      return;
    }

    let answeredInGroup = 0;
    qIdSet.forEach((qId) => {
      const val = answers[qId];
      if (val !== undefined && val !== null && val.toString().trim() !== '') {
        answeredInGroup += 1;
      }
    });

    // Guard against stale or orphaned graded entries where score > 0 yet 0 answers exist in draft
    if (typeof entry.score === 'number' && entry.score > 0 && answeredInGroup === 0) {
      gradedChanged = true;
      return;
    }

    gradedMap[groupKey] = entry.version ? entry : { ...entry, version: contentVersion };
  });

  if (gradedChanged) {
    try {
      if (Object.keys(gradedMap).length > 0) {
        storage.setItem(gradedKey, JSON.stringify(gradedMap));
      } else {
        storage.removeItem(gradedKey);
      }
    } catch (err) {
      console.error(err);
    }
  }

  // 6. Validate notes
  const rawNotes = safeParseJSON(storage.getItem(notesKey), {});
  const notes = {};
  let notesChanged = false;
  const passageIdSet = new Set(passageIds);
  Object.entries(rawNotes).forEach(([noteId, noteObj]) => {
    if (!noteObj || typeof noteObj !== 'object') {
      notesChanged = true;
      return;
    }
    if (passageIdSet.size > 0 && noteObj.passageId && !passageIdSet.has(noteObj.passageId)) {
      notesChanged = true;
      return;
    }
    notes[noteId] = noteObj;
  });
  if (notesChanged) {
    try {
      if (Object.keys(notes).length > 0) {
        storage.setItem(notesKey, JSON.stringify(notes));
      } else {
        storage.removeItem(notesKey);
      }
    } catch (err) {
      console.error(err);
    }
  }

  // 7. Circled numbers (PreIeltsListening1View)
  let circled = [];
  try {
    const parsedCircled = JSON.parse(storage.getItem(circledKey) || '[]');
    if (Array.isArray(parsedCircled)) circled = parsedCircled;
  } catch {
    circled = [];
  }

  // 8. Passage HTMLs
  const htmls = {};
  if (includeHtmls && Array.isArray(exercise.passages)) {
    exercise.passages.forEach((p) => {
      const htmlKey = `${storagePrefix}${id}_${p.id}_html`;
      try {
        const rawHtml = storage.getItem(htmlKey);
        if (cleanHtmlFn) {
          const cleaned = cleanHtmlFn(rawHtml, p.content, p.title);
          if (rawHtml && cleaned !== rawHtml) {
            storage.setItem(htmlKey, cleaned);
          }
          htmls[p.id] = cleaned;
        } else if (rawHtml) {
          htmls[p.id] = rawHtml;
        }
      } catch (err) {
        console.error(err);
      }
    });
  }

  // Stamp history entry and meta version if any state exists
  if (historyEntry && !historyEntry.version && historyKey) {
    try {
      rawHistoryObj[id] = { ...historyEntry, version: contentVersion };
      storage.setItem(historyKey, JSON.stringify(rawHistoryObj));
    } catch (err) {
      console.error(err);
    }
  }
  saveExerciseMeta(storagePrefix, id, contentVersion);

  return {
    contentVersion,
    answers,
    gradedMap,
    notes,
    circled,
    isSubmitted,
    htmls,
  };
}

export function sanitizeHistoryMap(rawHistory, itemsList, storagePrefix, historyKey) {
  if (!rawHistory || typeof rawHistory !== 'object') return {};
  const itemById = new Map((itemsList || []).map((item) => [item.id, item]));
  const cleaned = {};
  let changed = false;

  Object.entries(rawHistory).forEach(([id, entry]) => {
    if (!entry || typeof entry !== 'object') {
      changed = true;
      return;
    }
    const item = itemById.get(id);
    if (!entry.version && LEGACY_REPLACED_KEYS.has(`${storagePrefix}${id}`)) {
      changed = true;
      return;
    }
    if (
      item &&
      typeof item.totalQuestions === 'number' &&
      typeof entry.total === 'number' &&
      entry.total !== item.totalQuestions
    ) {
      changed = true;
      return;
    }
    cleaned[id] = entry;
  });

  if (changed && historyKey) {
    const storage = getStorageInstance();
    if (storage) {
      try {
        storage.setItem(historyKey, JSON.stringify(cleaned));
      } catch (err) {
        console.error('Failed to persist sanitized history:', err);
      }
    }
  }

  return cleaned;
}
