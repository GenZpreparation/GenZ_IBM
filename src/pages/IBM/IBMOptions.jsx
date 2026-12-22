import { useState } from 'react';
import { useTheme } from '../../providers/ThemeContext';
import {
  IBM_TRACK_OVERVIEW,
  IBM_ASSESSMENT_MCQS,
  IBM_CODING_PROBLEMS,
  IBM_INTERVIEW_QA,
} from './data/ibmSampleData';

export function IBMOptions({ setPage, onBack }) {
  const { C, isDark } = useTheme();
  const ibmAccent = '#0096a6';

  const [activeTab, setActiveTab] = useState('roadmap'); // 'roadmap' | 'mcqs' | 'coding' | 'interview'
  const [roundFilter, setRoundFilter] = useState('all');
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [revealedSolutions, setRevealedSolutions] = useState({});
  const [codeLang, setCodeLang] = useState('python');
  const [showSolutionCode, setShowSolutionCode] = useState({});
  const [openQaIds, setOpenQaIds] = useState({ ibm_int_1: true });

  const filteredMcqs =
    roundFilter === 'all'
      ? IBM_ASSESSMENT_MCQS
      : IBM_ASSESSMENT_MCQS.filter((q) => q.round === roundFilter);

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

        {/* Back to Companies Button */}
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
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = ibmAccent;
              e.currentTarget.style.color = ibmAccent;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = C.border;
              e.currentTarget.style.color = C.textMid;
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Companies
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
              <span style={{ fontSize: 12, color: C.textMut, fontWeight: 500 }}>
                {IBM_TRACK_OVERVIEW.role}
              </span>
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
                <span style={{ fontFamily: 'monospace', fontWeight: 800, fontSize: 16, color: ibmAccent }}>
                  IBM
                </span>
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
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '9px 16px',
                  borderRadius: 10,
                  border: `1px solid ${active ? ibmAccent : C.border}`,
                  background: active ? ibmAccent : C.bgCard,
                  color: active ? '#ffffff' : C.textMid,
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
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

                  <h3 style={{ margin: '0 0 8px 0', fontSize: 17, fontWeight: 800, color: C.navy }}>
                    {r.title}
                  </h3>

                  <div style={{ fontSize: 12, fontWeight: 600, color: ibmAccent, marginBottom: 8 }}>
                    {r.format}
                  </div>

                  <p style={{ margin: '0 0 14px 0', fontSize: 13, color: C.textMid, lineHeight: 1.55 }}>
                    {r.description}
                  </p>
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
                      } else if (r.id === 'round_2' || r.id === 'round_3') {
                        setRoundFilter(r.id);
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
                    Practice {r.number} →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: PRACTICE MCQS */}
        {activeTab === 'mcqs' && (
          <div>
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
                          <div style={{ fontWeight: 800, color: ibmAccent, marginBottom: 4 }}>
                            Concept: {q.solution.concept}
                          </div>
                          {q.solution.formula && (
                            <div style={{ fontFamily: 'monospace', fontSize: 12.5, marginBottom: 6 }}>
                              Formula: {q.solution.formula}
                            </div>
                          )}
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
                <div
                  key={prob.id}
                  style={{
                    borderRadius: 14,
                    border: `1px solid ${C.border}`,
                    background: C.bgCard,
                    padding: '24px',
                  }}
                >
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

                  <p style={{ margin: '0 0 14px 0', fontSize: 14, color: C.textMid, lineHeight: 1.6 }}>
                    {prob.description}
                  </p>

                  <div style={{ fontSize: 13, color: C.textMid, marginBottom: 12 }}>
                    <div><strong>Input Format:</strong> {prob.inputFormat}</div>
                    <div><strong>Output Format:</strong> {prob.outputFormat}</div>
                  </div>

                  {prob.examples?.map((ex, i) => (
                    <div
                      key={i}
                      style={{
                        padding: '12px 14px',
                        borderRadius: 10,
                        background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                        border: `1px solid ${C.border}`,
                        fontFamily: 'monospace',
                        fontSize: 12.5,
                        color: C.navy,
                        marginBottom: 14,
                      }}
                    >
                      <div><strong>Input:</strong> {ex.input}</div>
                      <div><strong>Output:</strong> {ex.output}</div>
                      {ex.explanation && <div style={{ fontFamily: 'inherit', color: C.textMid, marginTop: 4 }}>{ex.explanation}</div>}
                    </div>
                  ))}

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
                      <pre
                        style={{
                          margin: 0,
                          padding: '16px',
                          borderRadius: 10,
                          background: '#0f172a',
                          color: '#e2e8f0',
                          fontSize: 12.5,
                          overflowX: 'auto',
                          lineHeight: 1.55,
                        }}
                      >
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
                <div
                  key={item.id}
                  style={{
                    borderRadius: 14,
                    border: `1px solid ${C.border}`,
                    background: C.bgCard,
                    padding: '18px 22px',
                  }}
                >
                  <div
                    onClick={() => toggleQa(item.id)}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                      gap: 12,
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: ibmAccent,
                          background: isDark ? 'rgba(0,150,166,0.2)' : '#e0f7fa',
                          padding: '3px 9px',
                          borderRadius: 9999,
                          marginRight: 10,
                        }}
                      >
                        {item.category}
                      </span>
                      <span style={{ fontSize: 15, fontWeight: 700, color: C.navy }}>{item.question}</span>
                    </div>
                    <span style={{ fontSize: 18, fontWeight: 700, color: ibmAccent }}>{isOpen ? '−' : '+'}</span>
                  </div>

                  {isOpen && (
                    <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${C.border}`, fontSize: 13.5, color: C.textMid, lineHeight: 1.6 }}>
                      <p style={{ margin: '0 0 8px 0' }}>{item.answer}</p>
                      {item.tip && (
                        <div style={{ fontSize: 12.5, color: ibmAccent, fontWeight: 600 }}>
                          💡 Pro Tip: {item.tip}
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
    </div>
  );
}