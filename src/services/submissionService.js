import { supabase, isSupabaseConfigured, ensureStudentSession } from '../lib/supabaseClient';

// Google Apps Script Web App URL provided by user
export const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyklW07HibT6f4nXRIcZV7aYLacXEFH7Je-hdWAtolvVPx5hEnkXYdy57wRhUnusv1vrA/exec";

// Cloudflare Worker URL for AI Speaking Evaluator & Azure Speech Token
export const SPEAKING_WORKER_URL = "https://dream-edu-speaking.ngtquynh2001.workers.dev";

// Backup email recipient (FormSubmit service)
export const BACKUP_EMAIL_ENDPOINT = "https://formsubmit.co/ajax/ngtquynh2001@gmail.com";

/**
 * Format current timestamp to Vietnamese time string (HH:mm dd/MM/yyyy)
 */
export function getFormattedCurrentTime() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const hours = pad(now.getHours());
  const minutes = pad(now.getMinutes());
  const day = pad(now.getDate());
  const month = pad(now.getMonth() + 1);
  const year = now.getFullYear();
  return `${hours}:${minutes} ${day}/${month}/${year}`;
}

/**
 * Format duration seconds into human readable string (e.g. "15 phút 20 giây")
 */
export function formatDuration(seconds) {
  if (!seconds || isNaN(seconds) || seconds <= 0) return 'Dưới 1 phút';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs} giây`;
  if (secs === 0) return `${mins} phút`;
  return `${mins} phút ${secs} giây`;
}

/**
 * Send submission to Google Apps Script Webhook (Primary)
 */
async function sendToAppsScript(payload) {
  try {
    const bodyStr = JSON.stringify(payload);
    // Mode no-cors with text/plain ensures smooth direct POST across all browsers
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain"
      },
      body: bodyStr
    });
    return { success: true };
  } catch (err) {
    console.warn("Apps Script submission warning:", err);
    return { success: false, error: err };
  }
}

/**
 * Save to local submission history log
 */
function logLocalSubmission(record) {
  try {
    const raw = localStorage.getItem('dream_submission_log') || '[]';
    const list = JSON.parse(raw);
    list.unshift({
      ...record,
      id: `${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
      loggedAt: new Date().toISOString()
    });
    // Keep last 100 entries
    localStorage.setItem('dream_submission_log', JSON.stringify(list.slice(0, 100)));
  } catch (e) {
    console.error('Failed to log submission locally:', e);
  }
}

/**
 * Mirror non-live submission safely to Supabase submissions table
 */
async function mirrorSubmissionToSupabase({
  source = 'homework',
  moduleId,
  studentName,
  studentEmail = null,
  className = null,
  score = 0,
  totalQuestions = 0,
  durationSeconds = 0,
  answersPayload = {},
  speakingEvaluation = null,
}) {
  if (!isSupabaseConfigured || !supabase || !moduleId) return null;
  try {
    const user = await ensureStudentSession();
    if (!user) return null;

    const { data, error } = await supabase
      .from('submissions')
      .insert({
        student_user_id: user.id,
        source,
        session_id: null,
        module_id: moduleId,
        student_name: studentName,
        student_email: studentEmail,
        class_name: className,
        score,
        total_questions: totalQuestions,
        duration_seconds: Math.max(0, Math.round(Number(durationSeconds) || 0)),
        answers_payload: answersPayload,
        speaking_evaluation: speakingEvaluation,
      })
      .select('id')
      .maybeSingle();

    if (error) {
      console.warn('Supabase submission mirror notice:', error.message);
      return null;
    }
    return data;
  } catch (err) {
    console.warn('Supabase submission mirror warning:', err);
    return null;
  }
}

/**
 * Submit Live Session exercise securely via Edge Function grade-and-submit
 */
export async function submitLiveSessionResult({
  sessionId,
  moduleId,
  studentName,
  studentEmail = null,
  className = null,
  durationSeconds = 0,
  answersPayload = {},
}) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase chưa được cấu hình.');
  }

  const user = await ensureStudentSession();
  if (!user) {
    throw new Error('Không thể khởi tạo phiên học sinh ẩn danh (Anonymous Auth).');
  }

  const { data, error } = await supabase.functions.invoke('grade-and-submit', {
    body: {
      source: 'live_session',
      session_id: sessionId,
      module_id: moduleId,
      student_name: studentName,
      student_email: studentEmail,
      class_name: className,
      duration_seconds: durationSeconds,
      answers_payload: answersPayload,
    },
  });

  if (error) {
    throw new Error(error.message || 'Lỗi khi nộp bài lên hệ thống.');
  }
  if (data?.error) {
    throw new Error(data.error);
  }

  return data;
}

/**
 * Trigger 1-Click Homework Reminder Emails securely via Supabase Edge Function (Teacher JWT verified)
 */
export async function sendHomeworkReminders(reminders) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase chưa được cấu hình.');
  }

  const { data, error } = await supabase.functions.invoke('send-hw-reminders', {
    body: { reminders },
  });

  if (error) {
    throw new Error(error.message || 'Không thể gửi email nhắc nhở qua máy chủ.');
  }
  if (data?.error) {
    throw new Error(data.error);
  }
  return data;
}

/**
 * Submit Homework or Practice result
 */
export async function submitHomeworkOrPracticeResult({
  studentName,
  className,
  studentEmail = '',
  moduleId = '',
  testTitle,
  score,
  total,
  percentage,
  duration,
  wrongAnswers = '',
  answersPayload = {},
  writingText = '',
  type = 'Homework' // 'Homework' | 'Practice'
}) {
  const formattedTime = getFormattedCurrentTime();
  const safePercentage = percentage !== undefined ? percentage : (total > 0 ? Math.round((score / total) * 100) : 0);
  const formattedDuration = typeof duration === 'number' ? formatDuration(duration) : (duration || 'N/A');
  const numericDuration = typeof duration === 'number' ? duration : 0;
  const safeWrongAnswers = Array.isArray(wrongAnswers) ? wrongAnswers.join('; ') : (wrongAnswers || 'Không có (Đúng 100%)');

  const cleanName = (studentName || '').trim() || 'Học sinh chưa đặt tên';
  const cleanClass = (className || '').trim();

  const payload = {
    type: type,
    studentName: cleanName,
    className: cleanClass,
    phone: '',
    email: studentEmail || '',
    testTitle: testTitle || `${type} Bài tập`,
    score: score || 0,
    total: total || 0,
    percentage: safePercentage,
    duration: formattedDuration,
    wrongAnswers: safeWrongAnswers,
    ...(writingText ? { writingResponse: writingText, transcript: writingText } : {}),
    submittedAt: formattedTime
  };

  // Log locally
  logLocalSubmission(payload);

  // Mirror to Supabase submissions if moduleId is provided
  const canonicalModuleId = moduleId
    ? (moduleId.includes(':') ? moduleId : `${type === 'Practice' ? 'practice' : 'homework'}:${moduleId}`)
    : '';

  if (canonicalModuleId) {
    mirrorSubmissionToSupabase({
      source: type === 'Practice' ? 'self_practice' : 'homework',
      moduleId: canonicalModuleId,
      studentName: cleanName,
      studentEmail: studentEmail || null,
      className: cleanClass || null,
      score: score || 0,
      totalQuestions: total || 0,
      durationSeconds: numericDuration,
      answersPayload: answersPayload || { wrongAnswers: safeWrongAnswers },
    });
  }

  // Gửi trực tiếp đến Google Apps Script Webhook (Ghi Sheets + Email giáo viên)
  const result = await sendToAppsScript(payload);
  return result;
}

/**
 * Submit Vocab Study / Test result
 */
export async function submitVocabTestResult({
  studentName,
  className,
  moduleId = '',
  testTitle,
  score,
  total,
  percentage,
  duration,
  wrongAnswers = ''
}) {
  return submitHomeworkOrPracticeResult({
    studentName,
    className,
    moduleId: moduleId ? (moduleId.includes(':') ? moduleId : `vocab:${moduleId}`) : '',
    testTitle: testTitle || 'Kiểm tra Từ vựng',
    score,
    total,
    percentage,
    duration,
    wrongAnswers,
    type: 'Học từ vựng'
  });
}

/**
 * Submit Test Platform result (IELTS Mock Test Room)
 */
export async function submitTestPlatformResult({
  studentName = '',
  phone = '',
  email = '',
  moduleId = '',
  testTitle,
  score,
  total,
  percentage,
  ieltsBand,
  duration,
  wrongAnswers = '',
  answersPayload = {}
}) {
  const formattedTime = getFormattedCurrentTime();
  const safePercentage = percentage !== undefined ? percentage : (total > 0 ? Math.round((score / total) * 100) : 0);
  const formattedDuration = typeof duration === 'number' ? formatDuration(duration) : (duration || 'N/A');
  const numericDuration = typeof duration === 'number' ? duration : 0;
  const safeWrongAnswers = Array.isArray(wrongAnswers) ? wrongAnswers.join('; ') : (wrongAnswers || 'Không có (Đúng 100%)');
  const safeBand = ieltsBand ? `Band ${ieltsBand}` : 'N/A';

  const cleanName = (studentName || '').trim();
  const cleanPhone = (phone || '').trim();
  const cleanEmail = (email || '').trim();

  const payload = {
    type: 'Test Platform',
    studentName: cleanName || 'Thí sinh tự do (Ẩn danh)',
    className: '',
    phone: cleanPhone,
    email: cleanEmail,
    testTitle: testTitle || 'IELTS Mock Test',
    score: score || 0,
    total: total || 0,
    percentage: safePercentage,
    ieltsBand: safeBand,
    duration: formattedDuration,
    wrongAnswers: safeWrongAnswers,
    submittedAt: formattedTime
  };

  logLocalSubmission(payload);

  if (moduleId) {
    const canonicalModuleId = moduleId.includes(':') ? moduleId : `exam:${moduleId}`;
    mirrorSubmissionToSupabase({
      source: 'self_practice',
      moduleId: canonicalModuleId,
      studentName: cleanName || 'Thí sinh tự do (Ẩn danh)',
      studentEmail: cleanEmail || null,
      score: score || 0,
      totalQuestions: total || 0,
      durationSeconds: numericDuration,
      answersPayload,
    });
  }

  const result = await sendToAppsScript(payload);
  return result;
}

/**
 * Submit IELTS Speaking evaluation result (Practice or Mock Test)
 * Automatically saves recording to Google Drive (Lớp / Buổi học / File) & logs to Google Sheets (tab Speaking)
 */
export async function submitSpeakingResult({
  studentName = '',
  className = '',
  moduleId = '',
  sessionName = '',
  testTitle = '',
  overallBand = 0,
  criteria = {},
  azureMetrics = null,
  teacherSummary = '',
  keyErrors = '',
  transcript = '',
  audioBase64 = null,
  audioMimeType = 'audio/webm',
  type = 'Speaking Practice'
}) {
  const formattedTime = getFormattedCurrentTime();

  const payload = {
    isSpeaking: true,
    type,
    studentName: (studentName || '').trim() || 'Học sinh chưa đặt tên',
    className: (className || '').trim(),
    sessionName: sessionName || testTitle || 'Speaking Practice',
    testTitle: testTitle || sessionName || 'Speaking Practice',
    overallBand: overallBand || 0,
    criteria: criteria || {},
    azureMetrics: azureMetrics || {},
    teacherSummary: teacherSummary || '',
    keyErrors: keyErrors || '',
    transcript: transcript || '',
    audioBase64: audioBase64 || null,
    audioMimeType: audioMimeType || 'audio/webm',
    submittedAt: formattedTime
  };

  logLocalSubmission({
    ...payload,
    audioBase64: audioBase64 ? '(audio stored in Google Drive)' : null
  });

  if (moduleId) {
    const canonicalModuleId = moduleId.includes(':') ? moduleId : `speaking:${moduleId}`;
    mirrorSubmissionToSupabase({
      source: 'homework',
      moduleId: canonicalModuleId,
      studentName: payload.studentName,
      className: payload.className || null,
      score: overallBand || 0,
      totalQuestions: 9,
      durationSeconds: 0,
      answersPayload: { transcript },
      speakingEvaluation: { overallBand, criteria, azureMetrics, teacherSummary, keyErrors },
    });
  }

  const result = await sendToAppsScript(payload);
  return result;
}
