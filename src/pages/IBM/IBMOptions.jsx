import { useEffect, useMemo, useState } from 'react';
import { useTheme } from '../../providers/ThemeContext';
import {
  IBM_TRACK_OVERVIEW,
  IBM_ASSESSMENT_MCQS,
  IBM_CODING_PROBLEMS,
  IBM_INTERVIEW_QA,
} from './data/ibmSampleData';

function formatElapsed(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export function IBMOptions({ setPage, onBack }) {
  const { C, isDark } = useTheme();
  const ibmAccent = '#0096a6';

  const [activeTab, setActiveTab] = useState('roadmap'); // 'roadmap' | 'mcqs' | 'coding' | 'interview'
  const [roundFilter, setRoundFilter] = useState('round_3'); // 'all' | 'round_1' | 'round_2' | 'round_3'
  const [verbalView, setVerbalView] = useState('hub'); // 'hub' | 'intro' | 'quiz'
  const [sectionTab, setSectionTab] = useState('verbal'); // 'aptitude' | 'reasoning' | 'verbal'

  // Round 3 English topic selection UI
const ENGLISH_TOPICS = [
  'Grammar & Tenses',
  'Subject-Verb Agreement',
  'Active / Passive Voice',
  'Error Spotting',
  'Vocabulary & Prepositions',
  'Reading Comprehension',
];

const [selectedEnglishTopics, setSelectedEnglishTopics] =
  useState(ENGLISH_TOPICS);

  const toggleEnglishTopic = (topic) => {
  setSelectedEnglishTopics((prev) =>
    prev.includes(topic)
      ? prev.filter((item) => item !== topic)
      : [...prev, topic]
  );
};

const toggleAllEnglishTopics = () => {
  setSelectedEnglishTopics((prev) =>
    prev.length === ENGLISH_TOPICS.length
      ? []
      : [...ENGLISH_TOPICS]
  );
};
  // Quiz state for TCS-style Round 3 English BCT runner
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [submittedMap, setSubmittedMap] = useState({}); // { [qId]: { chosen, isCorrect } }
  const [statusMap, setStatusMap] = useState({}); // { [qId]: 'answered' | 'skipped' }
  const [showGrid, setShowGrid] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  // Legacy inline MCQ state (used for 'all' / 'round_1' / 'round_2' in hub)
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [revealedSolutions, setRevealedSolutions] = useState({});

  const [codeLang, setCodeLang] = useState('python');
  const [showSolutionCode, setShowSolutionCode] = useState({});
  const [openQaIds, setOpenQaIds] = useState({ ibm_int_1: true });

  const round3Questions = useMemo(
    () => IBM_ASSESSMENT_MCQS.filter((q) => q.round === 'round_3'),
    []
  );

  const filteredMcqs =
    roundFilter === 'all'
      ? IBM_ASSESSMENT_MCQS
      : IBM_ASSESSMENT_MCQS.filter((q) => q.round === roundFilter);

  useEffect(() => {
    if (verbalView !== 'quiz') return;
    const timer = setInterval(() => setElapsedSec((prev) => prev + 1), 1000);
    return () => clearInterval(timer);
  }, [verbalView]);

  const activeQuizQuestion = round3Questions[currentIdx] || null;
  const activeSubmission = activeQuizQuestion ? submittedMap[activeQuizQuestion.id] : null;

  const counts = useMemo(() => {
    let answered = 0;
    let skipped = 0;
    round3Questions.forEach((q) => {
      if (statusMap[q.id] === 'answered') answered += 1;
      else if (statusMap[q.id] === 'skipped') skipped += 1;
    });
    const unvisited = Math.max(round3Questions.length - answered - skipped, 0);
    return { answered, skipped, unvisited };
  }, [round3Questions, statusMap]);

  const openRound3Intro = () => {
    setActiveTab('mcqs');
    setRoundFilter('round_3');
    setSectionTab('verbal');
    setVerbalView('intro');
  };

  const startRound3Quiz = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setSubmittedMap({});
    setStatusMap({});
    setShowGrid(false);
    setElapsedSec(0);
    setVerbalView('quiz');
  };

  const jumpToQuestion = (idx) => {
    setCurrentIdx(idx);
    const q = round3Questions[idx];
    const prevSub = q ? submittedMap[q.id] : null;
    setSelectedOpt(prevSub ? prevSub.chosen : null);
  };

  const handleSubmitVerbalAnswer = () => {
    if (!activeQuizQuestion || selectedOpt === null) return;
    const isCorrect = selectedOpt === activeQuizQuestion.correct;
    setSubmittedMap((prev) => ({
      ...prev,
      [activeQuizQuestion.id]: { chosen: selectedOpt, isCorrect },
    }));
    setStatusMap((prev) => ({ ...prev, [activeQuizQuestion.id]: 'answered' }));
  };

  const handleSkipVerbalQuestion = () => {
    if (!activeQuizQuestion) return;
    if (!submittedMap[activeQuizQuestion.id]) {
      setStatusMap((prev) => ({ ...prev, [activeQuizQuestion.id]: 'skipped' }));
    }
    if (currentIdx + 1 < round3Questions.length) {
      jumpToQuestion(currentIdx + 1);
    }
  };

  const handleNextVerbalQuestion = () => {
    if (currentIdx + 1 < round3Questions.length) {
      jumpToQuestion(currentIdx + 1);
    } else {
      setVerbalView('intro');
    }
  };

  const handleSelectOption = (qId, optIdx) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }));
    setRevealedSolutions((prev) => ({ ...prev, [qId]: true }));
  };

  const toggleQa = (id) => {
    setOpenQaIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tabs = [
    { id: 'roadmap', label: `5-Round Roadmap (${IBM_TRACK_OVERVIEW.rounds.length})` },
    { id: 'mcqs', label: `Practice MCQs (${IBM_ASSESSMENT_MCQS.length})` },
    { id: 'coding', label: `Coding Problems (${IBM_CODING_PROBLEMS.length})` },
    { id: 'interview', label: `Interview & GD Prep (${IBM_INTERVIEW_QA.length})` },
  ];

  // FULL-SCREEN TCS-STYLE SPLIT QUIZ VIEW FOR ROUND 3
  if (verbalView === 'quiz' && activeQuizQuestion) {
    const correctOptionText = activeQuizQuestion.options[activeQuizQuestion.correct] || '';
    const explanationText =
      activeQuizQuestion.explanation ||
      activeQuizQuestion.solution?.shortcut ||
      activeQuizQuestion.solution?.steps?.join(' ') ||
      activeQuizQuestion.solution?.concept ||
      'Review the grammar or communication rule for this item.';

    return (
      <div style={{ minHeight: '100vh', background: '#eef3f5', color: '#0f172a', display: 'flex', flexDirection: 'column' }}>
        {/* Top Assessment Bar */}
        <div
          style={{
            background: '#ffffff',
            borderBottom: '1px solid #cbd5e1',
            padding: '10px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 6,
                background: '#0f4c81',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: 13,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              IBM
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15, color: '#0f172a' }}>IBM Round 3 • English BCT</div>
              <div style={{ fontSize: 12, color: '#475569' }}>Business Communication Section Assessment</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#64748b', letterSpacing: '0.05em' }}>TIME ELAPSED</div>
              <div style={{ fontFamily: 'monospace', fontWeight: 800, fontSize: 15, color: '#0f172a' }}>
                {formatElapsed(elapsedSec)}
              </div>
            </div>
            <button
              onClick={() => setVerbalView('intro')}
              style={{
                padding: '6px 12px',
                borderRadius: 6,
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                color: '#0f172a',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Exit
            </button>
          </div>
        </div>

        {/* Split Pane Body */}
        <div
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.35fr) minmax(320px, 0.85fr)',
            gap: 0,
          }}
        >
          {/* Left Panel: Question & Passage */}
          <div style={{ background: '#f8fafc', padding: '24px 28px', borderRight: '1px solid #cbd5e1', overflowY: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <span
                style={{
                  background: '#dbeafe',
                  color: '#0369a1',
                  fontWeight: 800,
                  fontSize: 11,
                  padding: '4px 10px',
                  borderRadius: 4,
                  letterSpacing: '0.05em',
                }}
              >
                QUESTION {String(currentIdx + 1).padStart(2, '0')}
              </span>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#475569' }}>
                Question {currentIdx + 1} of {round3Questions.length}
              </span>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
              <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 4, background: '#fee2e2', color: '#b91c1c' }}>
                {activeQuizQuestion.difficulty || 'Medium'}
              </span>
              <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 4, background: '#e0f2fe', color: '#0369a1' }}>
                {activeQuizQuestion.topic || 'English BCT'}
              </span>
              <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 4, background: '#0f4c81', color: '#ffffff' }}>
                IBM
              </span>
              <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 4, background: '#e2e8f0', color: '#334155' }}>
                {activeQuizQuestion.examTag || 'Round 3 • BCT'}
              </span>
            </div>

            {activeQuizQuestion.passage && (
              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid #cbd5e1',
                  borderRadius: 8,
                  padding: '16px 18px',
                  marginBottom: 16,
                  fontSize: 14.5,
                  lineHeight: 1.7,
                  color: '#0f172a',
                }}
              >
                {activeQuizQuestion.passage}
              </div>
            )}

            <div style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.65, color: '#0f172a' }}>
              {activeQuizQuestion.text}
            </div>
          </div>

          {/* Right Panel: Options, Feedback & Navigator */}
          <div style={{ background: '#ffffff', padding: '22px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontWeight: 800, fontSize: 14, color: '#0f172a' }}>Select Option:</span>
                <span style={{ fontSize: 12, color: '#64748b' }}>Choose correct option</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {activeQuizQuestion.options.map((opt, optIdx) => {
                  const isChosen = activeSubmission ? activeSubmission.chosen === optIdx : selectedOpt === optIdx;
                  const isCorrectOpt = activeQuizQuestion.correct === optIdx;

                  let borderColor = '#cbd5e1';
                  let bg = '#ffffff';
                  let badge = null;

                  if (activeSubmission) {
                    if (isChosen && !activeSubmission.isCorrect) {
                      borderColor = '#dc2626';
                      bg = '#fef2f2';
                      badge = <span style={{ color: '#dc2626', fontWeight: 800 }}>✕</span>;
                    } else if (isCorrectOpt) {
                      borderColor = '#16a34a';
                      bg = '#f0fdf4';
                      badge = <span style={{ color: '#16a34a', fontWeight: 800 }}>✓</span>;
                    }
                  } else if (isChosen) {
                    borderColor = ibmAccent;
                    bg = '#f0fdfa';
                  }

                  return (
                    <button
                      key={optIdx}
                      onClick={() => !activeSubmission && setSelectedOpt(optIdx)}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '13px 16px',
                        borderRadius: 8,
                        border: `1.5px solid ${borderColor}`,
                        background: bg,
                        color: '#0f172a',
                        fontSize: 13.5,
                        lineHeight: 1.45,
                        cursor: activeSubmission ? 'default' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span
                          style={{
                            width: 16,
                            height: 16,
                            borderRadius: '50%',
                            border: `2px solid ${isChosen ? (activeSubmission && !activeSubmission.isCorrect ? '#dc2626' : ibmAccent) : '#94a3b8'}`,
                            display: 'inline-block',
                            flexShrink: 0,
                          }}
                        />
                        <span>
                          <strong>{String.fromCharCode(65 + optIdx)}.</strong> {opt}
                        </span>
                      </span>
                      {badge}
                    </button>
                  );
                })}
              </div>

              {/* Action Row */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 18 }}>
                {!activeSubmission ? (
                  <>
                    <button
                      onClick={handleSkipVerbalQuestion}
                      style={{
                        padding: '9px 14px',
                        borderRadius: 6,
                        border: '1px solid #cbd5e1',
                        background: '#ffffff',
                        color: '#334155',
                        fontSize: 13,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      Skip Question
                    </button>
                    <button
                      onClick={handleSubmitVerbalAnswer}
                      disabled={selectedOpt === null}
                      style={{
                        padding: '9px 18px',
                        borderRadius: 6,
                        border: 'none',
                        background: selectedOpt === null ? '#cbd5e1' : '#0b8793',
                        color: '#ffffff',
                        fontSize: 13,
                        fontWeight: 700,
                        cursor: selectedOpt === null ? 'not-allowed' : 'pointer',
                      }}
                    >
                      Submit Answer
                    </button>
                  </>
                ) : (
                  <button
                    onClick={handleNextVerbalQuestion}
                    style={{
                      padding: '9px 18px',
                      borderRadius: 6,
                      border: 'none',
                      background: '#0b8793',
                      color: '#ffffff',
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {currentIdx + 1 < round3Questions.length ? 'Next Question →' : 'Finish Section →'}
                  </button>
                )}
              </div>

              {/* Post-Submit Explanation Card */}
              {activeSubmission && (
                <div
                  style={{
                    marginTop: 16,
                    padding: '14px 16px',
                    borderRadius: 8,
                    border: `1px solid ${activeSubmission.isCorrect ? '#86efac' : '#fca5a5'}`,
                    background: activeSubmission.isCorrect ? '#f0fdf4' : '#fef2f2',
                    fontSize: 13,
                    lineHeight: 1.55,
                  }}
                >
                  <div style={{ fontWeight: 800, color: activeSubmission.isCorrect ? '#15803d' : '#b91c1c', marginBottom: 6 }}>
                    {activeSubmission.isCorrect
                      ? `✓ Correct! (${String.fromCharCode(65 + activeQuizQuestion.correct)}. ${correctOptionText})`
                      : `✕ Incorrect! Correct option: ${String.fromCharCode(65 + activeQuizQuestion.correct)}. ${correctOptionText}`}
                  </div>
                  <div style={{ color: '#334155' }}>
                    <strong>💡 Explanation:</strong> {explanationText}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Compact Navigator */}
            <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: 12, marginTop: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11.5, color: '#475569' }}>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <span>
                    <strong style={{ color: '#16a34a' }}>● Answered ({counts.answered})</strong>
                  </span>
                  <span>
                    <strong style={{ color: '#d97706' }}>● Skipped ({counts.skipped})</strong>
                  </span>
                  <span>Unvisited ({counts.unvisited})</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span>
                    {String(counts.answered).padStart(2, '0')}/{round3Questions.length}
                  </span>
                  <button
                    onClick={() => setShowGrid((prev) => !prev)}
                    style={{
                      padding: '3px 8px',
                      borderRadius: 4,
                      border: '1px solid #cbd5e1',
                      background: '#f8fafc',
                      color: '#0f172a',
                      fontSize: 11,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    ▦ Grid
                  </button>
                </div>
              </div>

              {showGrid && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                  {round3Questions.map((q, idx) => {
                    const st = statusMap[q.id];
                    let bg = '#f1f5f9';
                    let color = '#334155';
                    if (st === 'answered') {
                      bg = '#dcfce7';
                      color = '#15803d';
                    } else if (st === 'skipped') {
                      bg = '#fef3c7';
                      color = '#b45309';
                    }
                    return (
                      <button
                        key={q.id}
                        onClick={() => jumpToQuestion(idx)}
                        style={{
                          width: 30,
                          height: 28,
                          borderRadius: 5,
                          border: idx === currentIdx ? `2px solid ${ibmAccent}` : '1px solid #cbd5e1',
                          background: bg,
                          color,
                          fontSize: 12,
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        background: C.bg,
        minHeight: 'calc(100vh - 64px)',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      <style>{`
        .ibm-options-wrap {
          max-width: 1200px;
          margin: 0 auto;
          padding: 24px 24px 60px 24px;
        }
        .ibm-hero-card {
          border-radius: 16px;
          border: 1px solid ${C.border};
          background: ${C.bgCard};
          padding: 28px 32px;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
        }
        .ibm-rounds-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 18px;
        }
        .ibm-round-card {
          border-radius: 14px;
          border: 1px solid ${C.border};
          background: ${C.bgCard};
          padding: 20px 22px;
          transition: all 0.18s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .ibm-round-card:hover {
          border-color: ${ibmAccent};
          transform: translateY(-2px);
        }
        @media (max-width: 680px) {
          .ibm-options-wrap {
            padding: 16px 14px 44px 14px !important;
          }
          .ibm-hero-card {
            padding: 20px 16px !important;
            margin-bottom: 18px !important;
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 16px !important;
          }
          .ibm-hero-preview {
            display: none !important;
          }
          .ibm-rounds-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <div className="ibm-options-wrap">
        {/* Breadcrumbs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 18, fontSize: 13 }}>
          <span onClick={() => setPage('home')} style={{ color: ibmAccent, cursor: 'pointer', fontWeight: 500 }}>
            Home
          </span>
          <span style={{ color: C.textMut }}>/</span>
          <span onClick={onBack} style={{ color: ibmAccent, cursor: 'pointer', fontWeight: 500 }}>
            Placement Preparation
          </span>
          <span style={{ color: C.textMut }}>/</span>
          <span style={{ color: C.textMid, fontWeight: 600 }}>IBM</span>
        </div>

        {/* Back Button */}
        <div style={{ marginBottom: 18 }}>
          <button
            onClick={onBack}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '7px 14px',
              borderRadius: 8,
              border: `1px solid ${C.border}`,
              background: C.bgCard,
              color: C.textMid,
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            ← Back to Companies
          </button>
        </div>

        {/* Hero Card */}
        <div className="ibm-hero-card">
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: ibmAccent,
                  background: isDark ? 'rgba(0, 150, 166, 0.2)' : '#e0f7fa',
                  border: `1px solid ${isDark ? 'rgba(0, 150, 166, 0.4)' : '#b2ebf2'}`,
                  padding: '4px 10px',
                  borderRadius: 9999,
                }}
              >
                ON-CAMPUS HIRING TRACK 2026
              </span>
              <span style={{ fontSize: 12, color: C.textMut, fontWeight: 500 }}>{IBM_TRACK_OVERVIEW.role}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10, flexWrap: 'wrap' }}>
              <h1 style={{ margin: 0, fontSize: 'clamp(24px, 4vw, 34px)', fontWeight: 800, color: C.navy, letterSpacing: '-0.02em' }}>
                {IBM_TRACK_OVERVIEW.company}
              </h1>
              <div
                style={{
                  padding: '4px 10px',
                  borderRadius: 8,
                  background: isDark ? 'rgba(0, 150, 166, 0.2)' : '#e0f7fa',
                  border: '1px solid rgba(0, 150, 166, 0.4)',
                }}
              >
                <span style={{ fontFamily: 'monospace', fontWeight: 800, fontSize: 16, color: ibmAccent }}>IBM</span>
              </div>
            </div>

            <p style={{ margin: 0, fontSize: 14, color: C.textMid, lineHeight: 1.6, maxWidth: 650 }}>
              Master the complete 5-round on-campus selection roadmap for IBM — from HackerRank coding and cognitive assessments to English BCT, Group Discussion, and Technical + HR interviews.
            </p>
          </div>

          <div
            className="ibm-hero-preview"
            style={{
              padding: '18px 24px',
              borderRadius: 14,
              border: `1px solid ${C.border}`,
              background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
              minWidth: 210,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 700, color: C.textMut, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
              Hiring Track
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.navy, marginBottom: 4 }}>IBM ASE / SDE</div>
            <div style={{ fontSize: 12, color: ibmAccent, fontWeight: 700 }}>{IBM_TRACK_OVERVIEW.packageRange}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id !== 'mcqs') setVerbalView('hub');
                }}
                style={{
                  padding: '9px 16px',
                  borderRadius: 10,
                  border: `1px solid ${active ? ibmAccent : C.border}`,
                  background: active ? ibmAccent : C.bgCard,
                  color: active ? '#ffffff' : C.textMid,
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: 5-ROUND ROADMAP */}
        {activeTab === 'roadmap' && (
          <div className="ibm-rounds-grid">
            {IBM_TRACK_OVERVIEW.rounds.map((r) => (
              <div key={r.id} className="ibm-round-card">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 800,
                        color: ibmAccent,
                        background: isDark ? 'rgba(0, 150, 166, 0.18)' : '#e0f7fa',
                        padding: '4px 10px',
                        borderRadius: 9999,
                      }}
                    >
                      {r.number}
                    </span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: C.textMut }}>⏱ {r.duration}</span>
                  </div>

                  <h3 style={{ margin: '0 0 8px 0', fontSize: 17, fontWeight: 800, color: C.navy }}>{r.title}</h3>
                  <div style={{ fontSize: 12, fontWeight: 600, color: ibmAccent, marginBottom: 8 }}>{r.format}</div>
                  <p style={{ margin: '0 0 14px 0', fontSize: 13, color: C.textMid, lineHeight: 1.55 }}>{r.description}</p>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: C.textMut,
                      padding: '6px 10px',
                      borderRadius: 8,
                      background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                      border: `1px solid ${C.border}`,
                      marginBottom: 12,
                    }}
                  >
                    {r.cutoff}
                  </div>

                  <button
                    onClick={() => {
                      if (r.id === 'round_1') {
                        setRoundFilter('round_1');
                        setActiveTab('coding');
                      } else if (r.id === 'round_3') {
                        openRound3Intro();
                      } else if (r.id === 'round_2') {
                        setRoundFilter('round_2');
                        setVerbalView('hub');
                        setActiveTab('mcqs');
                      } else {
                        setActiveTab('interview');
                      }
                    }}
                    style={{
                      width: '100%',
                      padding: '9px 14px',
                      borderRadius: 8,
                      border: `1px solid ${ibmAccent}`,
                      background: 'transparent',
                      color: ibmAccent,
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {r.id === 'round_3' ? 'Start English BCT Test →' : `Practice ${r.number} →`}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: PRACTICE MCQS + TCS-STYLE ROUND 3 INTRO CARD */}
        {activeTab === 'mcqs' && verbalView === 'intro' && (
          
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14, flexWrap: 'wrap' }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: '#0f4c81',
                  color: '#fff',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                IBM
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 16, color: C.navy }}>IBM Round 3</div>
                <div style={{ fontSize: 12, color: C.textMut }}>English Language & Business Communication</div>
              
              </div>
            </div>

            <div style={{ display: 'flex', gap: 18, borderBottom: `1px solid ${C.border}`, marginBottom: 24 }}>
              {[
                { id: 'aptitude', label: 'Round 1: CS / SQL' },
                { id: 'reasoning', label: 'Round 2: Cognitive' },
                { id: 'verbal', label: 'Round 3: English BCT' },
              ].map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => {
                    setSectionTab(sub.id);
                    if (sub.id !== 'verbal') {
                      setVerbalView('hub');
                      setRoundFilter(sub.id === 'aptitude' ? 'round_1' : 'round_2');
                    }
                  }}
                  style={{
                    padding: '8px 4px',
                    border: 'none',
                    borderBottom: sectionTab === sub.id ? `2.5px solid ${ibmAccent}` : '2.5px solid transparent',
                    background: 'transparent',
                    color: sectionTab === sub.id ? C.navy : C.textMut,
                    fontWeight: sectionTab === sub.id ? 700 : 500,
                    fontSize: 13.5,
                    cursor: 'pointer',
                  }}
                >
                  {sub.label}
                </button>
              ))}
            </div>

            <div
              style={{
                maxWidth: 680,
                margin: '0 auto',
                background: C.bgCard,
                border: `1px solid ${C.border}`,
                borderTop: `4px solid ${ibmAccent}`,
                borderRadius: 12,
                padding: '32px 28px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  margin: '0 auto 14px auto',
                  borderRadius: 12,
                  background: isDark ? 'rgba(0,150,166,0.2)' : '#e0f7fa',
                  color: ibmAccent,
                  fontSize: 22,
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                BCT
              </div>

              <h2 style={{ margin: '0 0 6px 0', fontSize: 24, fontWeight: 800, color: C.navy }}>
                English Language & Business Communication
              </h2>
              <p style={{ margin: '0 0 22px 0', fontSize: 13.5, color: C.textMid }}>
                {round3Questions.length} IBM Round 3 questions with instant feedback and detailed explanations
              </p>
  
              {/* English BCT Topic Selection */}
<div
  style={{
    textAlign: 'left',
    marginBottom: 22,
    marginTop: 24,
  }}
>
  <div
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 14,
      gap: 10,
    }}
  >
    <div>
      <div style={{ fontSize: 15, fontWeight: 800, color: C.navy }}>
        Select Topics
      </div>
      <div style={{ fontSize: 12, color: C.textMut, marginTop: 4 }}>
        Choose English topics for targeted practice.
      </div>
    </div>

    <button
      onClick={toggleAllEnglishTopics}
      style={{
        padding: '7px 12px',
        borderRadius: 8,
        border: `1px solid ${C.border}`,
        background: C.bgCard,
        color: ibmAccent,
        fontSize: 12,
        fontWeight: 700,
        cursor: 'pointer',
        whiteSpace: 'nowrap',
      }}
    >
      {selectedEnglishTopics.length === ENGLISH_TOPICS.length
        ? 'Deselect All'
        : 'Select All'}
    </button>
  </div>

  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
      gap: 10,
    }}
  >
    {ENGLISH_TOPICS.map((topic) => {
      const isSelected = selectedEnglishTopics.includes(topic);

      return (
        <button
          key={topic}
          onClick={() => toggleEnglishTopic(topic)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '12px 14px',
            borderRadius: 10,
            border: `1px solid ${
              isSelected ? ibmAccent : C.border
            }`,
            background: isSelected
              ? isDark
                ? 'rgba(0,150,166,0.14)'
                : '#f0fdfa'
              : C.bgCard,
            color: C.textMid,
            fontSize: 12.5,
            fontWeight: 600,
            textAlign: 'left',
            cursor: 'pointer',
          }}
        >
          <span
            style={{
              width: 17,
              height: 17,
              borderRadius: '50%',
              border: `1.5px solid ${
                isSelected ? ibmAccent : C.textMut
              }`,
              background: isSelected ? ibmAccent : 'transparent',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              fontSize: 11,
            }}
          >
            {isSelected ? '✓' : ''}
          </span>

          {topic}
        </button>
      );
    })}
  </div>

  <div
    style={{
      marginTop: 14,
      fontSize: 12,
      color: C.textMut,
    }}
  >
    {selectedEnglishTopics.length} of {ENGLISH_TOPICS.length} topics selected
  </div>
</div>

              

              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: 8,
                  background: isDark ? 'rgba(245,158,11,0.12)' : '#fffbeb',
                  border: '1px solid #fde68a',
                  color: isDark ? '#fcd34d' : '#92400e',
                  fontSize: 12.5,
                  textAlign: 'left',
                  marginBottom: 20,
                }}
              >
                💡 <strong>Tip:</strong> Jump between questions using the compact navigator. Green = answered, Yellow = skipped.
              </div>

              {/* Targeted Practice Action Panel */}
<div
  style={{
    marginTop: 24,
    padding: '18px 20px',
    border: `1px solid ${C.border}`,
    borderRadius: 12,
    background: C.bgCard,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
    flexWrap: 'wrap',
    textAlign: 'left',
  }}
>
  <div>
    <div style={{
      fontSize: 14,
      fontWeight: 800,
      color: C.navy,
      marginBottom: 5,
    }}>
      🎯 Select topics above to start targeted practice
    </div>

    <div style={{
      fontSize: 12,
      color: C.textMut,
    }}>
      {selectedEnglishTopics.length} topics selected for practice
    </div>
  </div>

  <button
    onClick={() => setVerbalView('practice')}
    disabled={selectedEnglishTopics.length === 0}
    style={{
      padding: '12px 20px',
      borderRadius: 8,
      border: 'none',
      background: selectedEnglishTopics.length === 0
        ? '#94a3b8'
        : '#2563eb',
      color: '#ffffff',
      fontSize: 13,
      fontWeight: 700,
      cursor: selectedEnglishTopics.length === 0
        ? 'not-allowed'
        : 'pointer',
      whiteSpace: 'nowrap',
    }}
  >
    Start Practice & View Solutions →
  </button>
</div>
            </div>
          </div>
        )}

        {activeTab === 'mcqs' && verbalView === 'hub' && (
          <div>
            {/* TCS-style Round 3 Module Card Banner */}
            <div
              style={{
                borderRadius: 14,
                border: `1px solid ${ibmAccent}`,
                background: isDark ? 'rgba(0,150,166,0.08)' : '#f0fdfa',
                padding: '18px 22px',
                marginBottom: 18,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 16,
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <strong style={{ fontSize: 16, color: C.navy }}>English Language / Business Communication (Round 3)</strong>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      padding: '2px 9px',
                      borderRadius: 9999,
                      background: isDark ? 'rgba(0,150,166,0.25)' : '#ccfbf1',
                      color: ibmAccent,
                    }}
                  >
                    {round3Questions.length} Questions • Verbal BCT
                  </span>
                </div>
                <div style={{ fontSize: 13, color: C.textMid }}>
                  Launch the split-screen TCS NQT-style assessment with live timer, instant feedback, and compact question grid.
                </div>
              </div>
              <button
                onClick={() => setVerbalView('intro')}
                style={{
                  padding: '9px 16px',
                  borderRadius: 8,
                  border: 'none',
                  background: ibmAccent,
                  color: '#ffffff',
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Start Verbal Test →
              </button>
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
              {[
                { id: 'all', label: 'All MCQs' },
                { id: 'round_1', label: 'Round 1 (CS / SQL)' },
                { id: 'round_2', label: 'Round 2 (Cognitive / Series)' },
                { id: 'round_3', label: 'Round 3 (English BCT)' },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setRoundFilter(f.id)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 8,
                    border: `1px solid ${roundFilter === f.id ? ibmAccent : C.border}`,
                    background: roundFilter === f.id ? (isDark ? 'rgba(0,150,166,0.2)' : '#e0f7fa') : C.bgCard,
                    color: roundFilter === f.id ? ibmAccent : C.textMid,
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {filteredMcqs.length === 0 ? (
              <div style={{ padding: 28, borderRadius: 14, border: `1px solid ${C.border}`, background: C.bgCard, color: C.textMid, fontSize: 14 }}>
                No MCQs added for this round filter yet — add questions with <code>round: &apos;{roundFilter}&apos;</code> in <code>ibmSampleData.js</code>.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {filteredMcqs.map((q, idx) => {
                  const chosen = selectedAnswers[q.id];
                  const isRevealed = revealedSolutions[q.id];
                  return (
                    <div
                      key={q.id}
                      style={{
                        borderRadius: 14,
                        border: `1px solid ${C.border}`,
                        background: C.bgCard,
                        padding: '22px 24px',
                      }}
                    >
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 10, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 11, fontWeight: 700, color: ibmAccent, background: isDark ? 'rgba(0,150,166,0.2)' : '#e0f7fa', padding: '3px 9px', borderRadius: 9999 }}>
                          {q.topic}
                        </span>
                        <span style={{ fontSize: 11, fontWeight: 600, color: C.textMut }}>
                          {q.difficulty} • {q.examTag}
                        </span>
                      </div>

                      <div style={{ fontSize: 15, fontWeight: 700, color: C.navy, marginBottom: 14, lineHeight: 1.5 }}>
                        Q{idx + 1}. {q.text}
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                        {q.options.map((opt, optIdx) => {
                          const isSelected = chosen === optIdx;
                          const isCorrect = q.correct === optIdx;
                          let borderColor = C.border;
                          let bg = isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc';

                          if (isRevealed) {
                            if (isCorrect) {
                              borderColor = '#16a34a';
                              bg = isDark ? 'rgba(22,163,74,0.18)' : '#dcfce7';
                            } else if (isSelected) {
                              borderColor = '#dc2626';
                              bg = isDark ? 'rgba(220,38,38,0.18)' : '#fee2e2';
                            }
                          }

                          return (
                            <div
                              key={optIdx}
                              onClick={() => handleSelectOption(q.id, optIdx)}
                              style={{
                                padding: '11px 14px',
                                borderRadius: 10,
                                border: `1.5px solid ${borderColor}`,
                                background: bg,
                                color: C.navy,
                                fontSize: 13.5,
                                fontWeight: 500,
                                cursor: 'pointer',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                              }}
                            >
                              <span>
                                <strong>{String.fromCharCode(65 + optIdx)}.</strong> {opt}
                              </span>
                              {isRevealed && isCorrect && <span style={{ color: '#16a34a', fontWeight: 700, fontSize: 12 }}>✓ Correct</span>}
                              {isRevealed && isSelected && !isCorrect && <span style={{ color: '#dc2626', fontWeight: 700, fontSize: 12 }}>✗ Wrong</span>}
                            </div>
                          );
                        })}
                      </div>

                      {isRevealed && q.solution && (
                        <div
                          style={{
                            marginTop: 14,
                            padding: '14px 16px',
                            borderRadius: 10,
                            background: isDark ? 'rgba(0,150,166,0.1)' : '#f0fdfa',
                            border: `1px solid ${isDark ? 'rgba(0,150,166,0.35)' : '#99f6e4'}`,
                            fontSize: 13,
                            color: C.textMid,
                            lineHeight: 1.6,
                          }}
                        >
                          <div style={{ fontWeight: 800, color: ibmAccent, marginBottom: 4 }}>Concept: {q.solution.concept}</div>
                          {q.solution.formula && <div style={{ fontFamily: 'monospace', fontSize: 12.5, marginBottom: 6 }}>Formula: {q.solution.formula}</div>}
                          <ul style={{ margin: '4px 0 6px 18px', padding: 0 }}>
                            {q.solution.steps.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ul>
                          {q.solution.shortcut && (
                            <div>
                              <strong>Shortcut:</strong> {q.solution.shortcut}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: CODING PROBLEMS */}
        {activeTab === 'coding' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {IBM_CODING_PROBLEMS.map((prob, idx) => {
              const isOpen = !!showSolutionCode[prob.id];
              return (
                <div key={prob.id} style={{ borderRadius: 14, border: `1px solid ${C.border}`, background: C.bgCard, padding: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap', gap: 8 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: ibmAccent, background: isDark ? 'rgba(0,150,166,0.2)' : '#e0f7fa', padding: '3px 9px', borderRadius: 9999 }}>
                        {prob.topic}
                      </span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: C.textMut }}>{prob.difficulty}</span>
                    </div>
                    <span style={{ fontSize: 12, fontFamily: 'monospace', color: C.textMut }}>
                      Time: {prob.timeComplexity} | Space: {prob.spaceComplexity}
                    </span>
                  </div>
                  <h3 style={{ margin: '0 0 10px 0', fontSize: 18, fontWeight: 800, color: C.navy }}>
                    {idx + 1}. {prob.title}
                  </h3>
                  <p style={{ margin: '0 0 14px 0', fontSize: 14, color: C.textMid, lineHeight: 1.6 }}>{prob.description}</p>
                  <button
                    onClick={() => setShowSolutionCode((prev) => ({ ...prev, [prob.id]: !prev[prob.id] }))}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 8,
                      border: `1px solid ${ibmAccent}`,
                      background: isOpen ? ibmAccent : 'transparent',
                      color: isOpen ? '#fff' : ibmAccent,
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {isOpen ? 'Hide Optimal Solution' : 'View Optimal Solution'}
                  </button>
                  {isOpen && (
                    <div style={{ marginTop: 14 }}>
                      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                        {['python', 'java'].map((lang) => (
                          <button
                            key={lang}
                            onClick={() => setCodeLang(lang)}
                            style={{
                              padding: '5px 12px',
                              borderRadius: 6,
                              border: `1px solid ${codeLang === lang ? ibmAccent : C.border}`,
                              background: codeLang === lang ? ibmAccent : C.bgCard,
                              color: codeLang === lang ? '#fff' : C.textMid,
                              fontSize: 12,
                              fontWeight: 700,
                              cursor: 'pointer',
                              textTransform: 'uppercase',
                            }}
                          >
                            {lang}
                          </button>
                        ))}
                      </div>
                      <pre style={{ margin: 0, padding: '16px', borderRadius: 10, background: '#0f172a', color: '#e2e8f0', fontSize: 12.5, overflowX: 'auto' }}>
                        <code>{codeLang === 'python' ? prob.pythonCode : prob.javaCode}</code>
                      </pre>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 4: INTERVIEW & GD PREP */}
        {activeTab === 'interview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {IBM_INTERVIEW_QA.map((item) => {
              const isOpen = !!openQaIds[item.id];
              return (
                <div key={item.id} style={{ borderRadius: 14, border: `1px solid ${C.border}`, background: C.bgCard, padding: '18px 22px' }}>
                  <div onClick={() => toggleQa(item.id)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', gap: 12 }}>
                    <div>
                      <span style={{ fontSize: 11, fontWeight: 700, color: ibmAccent, background: isDark ? 'rgba(0,150,166,0.2)' : '#e0f7fa', padding: '3px 9px', borderRadius: 9999, marginRight: 10 }}>
                        {item.category}
                      </span>
                      <span style={{ fontSize: 15, fontWeight: 700, color: C.navy }}>{item.question}</span>
                    </div>
                    <span style={{ fontSize: 18, fontWeight: 700, color: ibmAccent }}>{isOpen ? '−' : '+'}</span>
                  </div>
                  {isOpen && (
                    <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.border}`, fontSize: 13.5, color: C.textMid, lineHeight: 1.6 }}>
                      <p style={{ margin: '0 0 8px 0' }}>{item.answer}</p>
                      {item.tip && <div style={{ fontSize: 12.5, color: ibmAccent, fontWeight: 600 }}>💡 Pro Tip: {item.tip}</div>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}