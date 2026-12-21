import { useTheme } from '../../providers/ThemeContext';

export function IBMOptions({ setPage, onBack }) {
  const { C, isDark } = useTheme();
  const ibmAccent = '#0096a6';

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
          margin-bottom: 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
        }
        .ibm-rounds-placeholder {
          border-radius: 16px;
          border: 1.5px dashed ${C.borderDark || C.border};
          background: ${isDark ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.7)'};
          padding: 36px 24px;
          text-align: center;
          color: ${C.textMid};
        }
        @media (max-width: 680px) {
          .ibm-options-wrap {
            padding: 16px 14px 44px 14px !important;
          }
          .ibm-hero-card {
            padding: 20px 16px !important;
            margin-bottom: 20px !important;
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 16px !important;
          }
          .ibm-hero-preview {
            display: none !important;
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

        {/* Hero Card (EPAM-style UI) */}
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
                Associate System Engineer / Software Developer
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10, flexWrap: 'wrap' }}>
              <h1 style={{ margin: 0, fontSize: 'clamp(24px, 4vw, 34px)', fontWeight: 800, color: C.navy, letterSpacing: '-0.02em' }}>
                IBM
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
              Master the complete on-campus selection roadmap for IBM. Build each hiring round, cognitive &amp; coding assessment, and interview preparation module below.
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
            <div style={{ fontSize: 12, color: ibmAccent, fontWeight: 700 }}>4.5 – 6.5 LPA</div>
          </div>
        </div>

        {/* Empty Rounds Workspace for Developer */}
        <div className="ibm-rounds-placeholder">
          <div style={{ fontSize: 15, fontWeight: 800, color: C.navy, marginBottom: 6 }}>
            IBM Rounds &amp; Assessments Workspace
          </div>
          <div style={{ fontSize: 13, color: C.textMid }}>
            Add IBM hiring round cards and assessment modules inside <code>src/pages/IBM/IBMOptions.jsx</code>.
          </div>
        </div>
      </div>
    </div>
  );
}
