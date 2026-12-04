import { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Play,
  Radio,
  Search,
  Clock,
  Users,
  BookOpen,
  ExternalLink,
  CheckCircle2,
  Loader2,
  Sparkles,
  Trash2,
  Eye,
  X,
  FileText,
} from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';
import { useTeacherAuth } from '../../context/TeacherAuthContext';
import { listContentCatalog } from '../../services/contentService';

function generateSixDigitPin() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export default function TeacherDashboard() {
  const { user } = useTeacherAuth();
  const navigate = useNavigate();

  const [catalog, setCatalog] = useState([]);
  const [classes, setClasses] = useState([]);
  const [recentSessions, setRecentSessions] = useState([]);
  const [recentSubmissions, setRecentSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Live session launch form
  const [moduleFilter, setModuleFilter] = useState('homework');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModuleId, setSelectedModuleId] = useState('');
  const [selectedClassId, setSelectedClassId] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(20);
  const [creating, setCreating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function init() {
      if (!supabase || !user) {
        if (!cancelled) setLoading(false);
        return;
      }
      try {
        const [contentItems, classesRes, sessionsRes, subsRes] = await Promise.all([
          listContentCatalog(),
          supabase.from('classes').select('id, name, schedule').eq('teacher_id', user.id).order('created_at', { ascending: false }),
          supabase
            .from('live_sessions')
            .select('id, room_pin, current_module_id, session_state, created_at, class_id')
            .eq('teacher_id', user.id)
            .order('created_at', { ascending: false })
            .limit(10),
          supabase
            .from('submissions')
            .select('id, student_name, class_name, module_id, source, score, total_questions, duration_seconds, answers_payload, submitted_at')
            .order('submitted_at', { ascending: false })
            .limit(20),
        ]);

        if (cancelled) return;
        setCatalog(contentItems);
        setClasses(classesRes.data || []);
        setRecentSessions(sessionsRes.data || []);
        setRecentSubmissions(subsRes.data || []);
      } catch (err) {
        console.error('Error loading TeacherDashboard:', err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    init();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const filteredCatalog = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return catalog.filter((item) => {
      if (!['homework', 'practice', 'exam'].includes(item.module_type)) return false;
      if (moduleFilter !== 'all' && item.module_type !== moduleFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.level.toLowerCase().includes(q)
      );
    });
  }, [catalog, moduleFilter, searchTerm]);

  const activeModuleId = useMemo(() => {
    if (selectedModuleId && filteredCatalog.some((c) => c.id === selectedModuleId)) {
      return selectedModuleId;
    }
    return filteredCatalog[0]?.id || '';
  }, [selectedModuleId, filteredCatalog]);

  const handleLaunchLiveSession = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!activeModuleId) {
      setErrorMsg('Vui lòng chọn một bài tập để chiếu cho lớp.');
      return;
    }
    if (!supabase || !user) return;

    setCreating(true);
    try {
      const totalSeconds = Math.max(60, Number(durationMinutes || 20) * 60);
      let created = null;

      // Retry up to 3 times if random 6-digit PIN collides
      for (let attempt = 0; attempt < 3; attempt++) {
        const pin = generateSixDigitPin();
        const { data, error } = await supabase
          .from('live_sessions')
          .insert({
            room_pin: pin,
            teacher_id: user.id,
            class_id: selectedClassId || null,
            current_module_id: activeModuleId,
            session_state: {
              status: 'waiting',
              currentSectionIndex: 0,
              currentQuestionIndex: 0,
              isAudioPlaying: false,
              audioTrackIndex: 0,
              audioCurrentTime: 0,
              showAnswer: false,
              showLeaderboard: false,
              timeRemaining: totalSeconds,
              totalDuration: totalSeconds,
              startedAt: null,
            },
          })
          .select('id')
          .single();

        if (!error && data) {
          created = data;
          break;
        }
        if (error && !error.message.includes('duplicate')) {
          throw new Error(error.message);
        }
      }

      if (!created) {
        throw new Error('Không thể sinh mã PIN phòng Live, vui lòng thử lại.');
      }

      navigate(`/teacher/live/${created.id}`);
    } catch (err) {
      setErrorMsg(err.message || 'Lỗi tạo phòng Live.');
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteSession = async (sessionId) => {
    if (!window.confirm('Xóa lịch sử phòng live này?')) return;
    await supabase.from('live_sessions').delete().eq('id', sessionId);
    setRecentSessions((prev) => prev.filter((s) => s.id !== sessionId));
  };

  if (loading) {
    return (
      <div className="py-20 flex items-center justify-center gap-2 text-gray-500 text-sm font-semibold">
        <Loader2 size={18} className="animate-spin text-primary" />
        <span>Đang tải dữ liệu Teacher Cockpit...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Launch New Live Room */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-xs p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary bg-blue-50 px-2.5 py-1 rounded-full mb-2">
              <Radio size={13} />
              <span>Phát đề trực tiếp trên lớp</span>
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-gray-900">
              Khởi tạo Phòng Học Live (Live Classroom)
            </h1>
          </div>
          <div className="text-xs font-semibold text-gray-500">
            Kho dữ liệu Supabase: <strong className="text-gray-900">{catalog.length}</strong> học liệu
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLaunchLiveSession} className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Module Filter & Search */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'homework', label: 'Homework' },
                { id: 'practice', label: 'Practice' },
                { id: 'exam', label: 'IELTS Exams' },
                { id: 'all', label: 'Tất cả' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setModuleFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    moduleFilter === tab.id
                      ? 'bg-primary text-white shadow-xs'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search size={15} className="absolute left-3.5 top-3 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm tên bài tập, mã bài hoặc trình độ..."
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            <select
              value={activeModuleId}
              onChange={(e) => setSelectedModuleId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              {filteredCatalog.length === 0 ? (
                <option value="">
                  {catalog.length === 0
                    ? 'Kho content_bank trống — Hãy chạy npm run migrate'
                    : 'Không có bài tập khớp bộ lọc'}
                </option>
              ) : (
                filteredCatalog.map((item) => (
                  <option key={item.id} value={item.id}>
                    [{item.module_type.toUpperCase()} • {item.skill}] {item.title}
                  </option>
                ))
              )}
            </select>
          </div>

          {/* Class, Duration & Launch Button */}
          <div className="lg:col-span-5 space-y-3 bg-slate-50 rounded-2xl p-4 border border-gray-200/80">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center gap-1.5">
                <Users size={13} className="text-primary" />
                <span>Gắn với Lớp học (Tuỳ chọn)</span>
              </label>
              <select
                value={selectedClassId}
                onChange={(e) => setSelectedClassId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-semibold bg-white"
              >
                <option value="">-- Phòng mở tự do (Mọi học sinh) --</option>
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} {c.schedule ? `(${c.schedule})` : ''}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center gap-1.5">
                <Clock size={13} className="text-primary" />
                <span>Thời gian làm bài (Phút)</span>
              </label>
              <select
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-semibold bg-white"
              >
                {[5, 10, 15, 20, 25, 30, 40, 45, 60].map((m) => (
                  <option key={m} value={m}>
                    {m} phút
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={creating || !activeModuleId}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-indigo-700 hover:opacity-95 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {creating ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />}
              <span>Tạo Phòng Live & Lấy Mã PIN</span>
            </button>
          </div>
        </form>
      </div>

      {/* Bottom Grid: Recent Live Sessions & Latest Submissions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Live Rooms */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xs p-6">
          <h2 className="text-base font-black text-gray-900 mb-4 flex items-center gap-2">
            <Sparkles size={17} className="text-primary" />
            <span>Phòng Live gần đây</span>
          </h2>
          {recentSessions.length === 0 ? (
            <p className="text-xs text-gray-500 py-6 text-center">Chưa có phòng live nào được tạo.</p>
          ) : (
            <div className="space-y-2.5">
              {recentSessions.map((sess) => {
                const mod = catalog.find((c) => c.id === sess.current_module_id);
                const status = sess.session_state?.status || 'waiting';
                return (
                  <div
                    key={sess.id}
                    className="p-3.5 rounded-2xl border border-gray-200 hover:border-primary/40 transition flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded-md bg-blue-50 text-primary font-mono font-black text-xs">
                          PIN: {sess.room_pin}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                            status === 'finished'
                              ? 'bg-gray-100 text-gray-600'
                              : status === 'in_progress'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {status}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-gray-800 truncate">
                        {mod?.title || sess.current_module_id || 'Chưa chọn bài'}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => navigate(`/teacher/live/${sess.id}`)}
                        className="px-3 py-1.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-container flex items-center gap-1 cursor-pointer"
                      >
                        <ExternalLink size={12} />
                        <span>Mở Cockpit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSession(sess.id)}
                        className="p-1.5 rounded-xl text-gray-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                        title="Xóa phiên"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Student Submissions */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xs p-6">
          <h2 className="text-base font-black text-gray-900 mb-4 flex items-center gap-2">
            <BookOpen size={17} className="text-emerald-600" />
            <span>Bài nộp mới nhất từ học sinh</span>
          </h2>
          {recentSubmissions.length === 0 ? (
            <p className="text-xs text-gray-500 py-6 text-center">Chưa có bản ghi nộp bài nào trên Supabase.</p>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {recentSubmissions.map((sub) => (
                <div
                  key={sub.id}
                  className="p-3 rounded-2xl bg-slate-50 border border-gray-200/80 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-gray-900 flex items-center gap-1.5">
                      <CheckCircle2 size={13} className="text-emerald-600 shrink-0" />
                      <span className="truncate">{sub.student_name}</span>
                      {sub.class_name && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white border border-gray-200 text-gray-600">
                          {sub.class_name}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-gray-500 truncate mt-0.5">
                      {sub.module_id} • {sub.source}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="text-right">
                      <div className="font-black text-primary">
                        {sub.score}/{sub.total_questions}
                      </div>
                      <div className="text-[10px] text-gray-400">
                        {new Date(sub.submitted_at).toLocaleString('vi-VN')}
                      </div>
                    </div>
                    {sub.answers_payload && Object.keys(sub.answers_payload).length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedSubmission(sub)}
                        className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-primary/5 text-primary border border-gray-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                        title="Xem chi tiết bài làm & bài viết Writing"
                      >
                        <Eye size={12} />
                        <span>Xem</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Submission Detail & Writing Essay Inspection Modal */}
      {selectedSubmission && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedSubmission(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-4 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-gray-900 flex items-center gap-2">
                  <FileText size={18} className="text-primary" />
                  <span>Bài nộp của {selectedSubmission.student_name}</span>
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {selectedSubmission.class_name ? `Lớp ${selectedSubmission.class_name} • ` : ''}
                  {selectedSubmission.module_id} • Điểm: {selectedSubmission.score}/{selectedSubmission.total_questions} •{' '}
                  {new Date(selectedSubmission.submitted_at).toLocaleString('vi-VN')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSubmission(null)}
                className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {selectedSubmission.answers_payload?.writing_task_1 !== undefined && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-purple-900">
                  <span>Bài viết Writing Task 1</span>
                  <span>
                    {selectedSubmission.answers_payload?.writingWordCount ??
                      String(selectedSubmission.answers_payload.writing_task_1 || '')
                        .trim()
                        .split(/\s+/)
                        .filter(Boolean).length}{' '}
                    từ
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-purple-50/40 border border-purple-200 text-sm text-gray-800 whitespace-pre-wrap max-h-64 overflow-y-auto leading-relaxed">
                  {selectedSubmission.answers_payload.writing_task_1 || '(Học sinh bỏ trống bài viết)'}
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="text-xs font-bold text-gray-700">Chi tiết câu trả lời đã lưu:</div>
              <div className="max-h-56 overflow-y-auto rounded-2xl border border-gray-200 divide-y divide-gray-100 text-xs">
                {Object.entries(selectedSubmission.answers_payload || {})
                  .filter(([k]) => !['writing_task_1', 'writingWordCount', 'listeningScore', 'listeningTotal', 'readingScore', 'readingTotal'].includes(k))
                  .map(([k, v]) => (
                    <div key={k} className="px-3.5 py-2 flex items-start justify-between gap-3">
                      <span className="font-mono font-bold text-gray-500">{k}</span>
                      <span className="font-semibold text-gray-900 text-right break-words">
                        {v ? String(v) : '(Bỏ trống)'}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
