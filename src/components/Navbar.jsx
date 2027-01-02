import { useState, useRef, useEffect } from 'react';
import { useTheme } from '../providers/ThemeContext';

/* ── Inline SVG Icons matching GenZprep Navbar ── */
function HouseIcon({ size = 14, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9.5L12 3l9 6.5V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9.5z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}
function BriefcaseIcon({ size = 14, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}
function BookOpenIcon({ size = 14, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}
function FileTextIcon({ size = 14, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}
function UsersGroupIcon({ size = 14, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
function LayoutDashboardIcon({ size = 14, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}
function GridFourIcon({ size = 14, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}
function CodeIcon({ size = 15, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
function DatabaseIcon({ size = 15, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  );
}
function SunIcon({ size = 16, color = '#fbbf24' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}
function MoonIcon({ size = 16, color = '#A879FF' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

const PLACEMENT_COMPANIES = [
  { id: 'ibm', name: 'IBM', sub: 'ASE & Software Developer Track', icon: 'IBM', color: '#0062FF', live: true },
  { id: 'capgemini', name: 'Capgemini', sub: 'Cognitive Games & Analyst', icon: 'C', color: '#0070AD', live: false },
  { id: 'epam', name: 'EPAM', sub: '5-Round Campus Hiring Track', icon: 'Ep', color: '#0096a6', live: false },
  { id: 'cognizant', name: 'Cognizant', sub: 'GenC & GenC Next', icon: 'Cg', color: '#1961ac', live: false },
  { id: 'infosys', name: 'Infosys', sub: 'InfyTQ & Campus Prep', icon: 'I', color: '#006EAF', live: false },
  { id: 'tcs', name: 'TCS', sub: 'NQT Ninja, Digital & Prime', icon: 'T', color: '#1a73e8', live: false },
  { id: 'accenture', name: 'Accenture', sub: 'ASE & Cognitive Rounds', icon: 'A', color: '#a100ff', live: false },
  { id: 'wipro', name: 'Wipro', sub: 'Elite NLTH & WILP', icon: 'W', color: '#7a1ea1', live: false },
];

const PRACTICE_DROPDOWN_LINKS = [
  { id: 'dsa-sheet', label: 'DSA Sheet ⚡', sub: '87+ SDE Coding Problems', icon: CodeIcon },
  { id: 'sql-sheet', label: 'SQL Sheet 💾', sub: 'MySQL & PostgreSQL Queries', icon: DatabaseIcon },
];

const MORE_DROPDOWN_LINKS = [
  { id: 'jobs', label: 'Jobs & Openings' },
  { id: 'ai-mock-interview', label: 'AI Interview' },
  { id: 'university-exams', label: 'University Notes' },
  { id: 'blog', label: 'Blogs & Guides' },
  { id: 'resume-analyzer', label: 'AI Resume ATS Score' },
  { id: 'verify', label: 'Verify Certificate' },
];

export function Navbar({ page, setPage }) {
  const { C, isDark, toggle } = useTheme();
  const [placementDropdownOpen, setPlacementDropdownOpen] = useState(false);
  const [practiceDropdownOpen, setPracticeDropdownOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const placementRef = useRef(null);
  const practiceRef = useRef(null);
  const moreRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e) => {
      if (placementRef.current && !placementRef.current.contains(e.target)) setPlacementDropdownOpen(false);
      if (practiceRef.current && !practiceRef.current.contains(e.target)) setPracticeDropdownOpen(false);
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreDropdownOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const isHomeActive = page === 'home';
  const isPlacementActive = page === 'ibm';
  const isPracticeActive = page === 'digit-challenge';

  return (
    <>
      <style>{`
        @media (min-width: 769px) {
          .floating-desktop-nav-outer {
            position: fixed !important;
            top: 12px !important;
            left: 0 !important;
            right: 0 !important;
            z-index: 250 !important;
            display: flex !important;
            justify-content: center !important;
            padding: 0 16px !important;
            pointer-events: none !important;
          }
          .floating-desktop-nav-container {
            pointer-events: auto !important;
            width: 100% !important;
            max-width: 1380px !important;
            height: 56px !important;
            border-radius: 9999px !important;
            background: ${isDark ? 'rgba(20, 34, 56, 0.96)' : 'rgba(255, 255, 255, 0.96)'} !important;
            backdrop-filter: blur(20px) !important;
            -webkit-backdrop-filter: blur(20px) !important;
            border: 1px solid ${isDark ? '#29415A' : '#D5E6F2'} !important;
            box-shadow: ${isDark
              ? '0 12px 34px -6px rgba(0, 0, 0, 0.65), 0 0 24px rgba(255, 120, 41, 0.12)'
              : '0 10px 30px rgba(7, 25, 54, 0.08), 0 0 18px rgba(217, 79, 11, 0.06)'} !important;
            display: flex !important;
            align-items: center !important;
            justify-content: space-between !important;
            padding: 6px 10px 6px 16px !important;
            gap: 10px !important;
            transition: height 0.25s ease, background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease !important;
          }
          .floating-desktop-nav-container.is-scrolled {
            height: 52px !important;
          }
          .floating-nav-middle-wrap {
            display: flex !important;
            align-items: center !important;
            gap: 4px !important;
          }
          @media (max-width: 1280px) {
            .floating-nav-middle-wrap { gap: 2px !important; }
          }
          .floating-nav-link-btn {
            position: relative !important;
            display: inline-flex !important;
            align-items: center !important;
            gap: 6px !important;
            padding: 7px 12px !important;
            border-radius: 9999px !important;
            font-family: 'Space Grotesk', sans-serif !important;
            font-size: 13px !important;
            font-weight: 500 !important;
            line-height: 1 !important;
            letter-spacing: -0.01em !important;
            white-space: nowrap !important;
            cursor: pointer !important;
            transition: all 0.18s cubic-bezier(0.2, 0.8, 0.2, 1) !important;
            border: 1px solid transparent !important;
            color: ${isDark ? '#cbd5e1' : '#334155'} !important;
            background: transparent !important;
          }
          @media (max-width: 1280px) {
            .floating-nav-link-btn { padding: 6px 9px !important; font-size: 12.2px !important; }
          }
          .floating-nav-link-btn:hover {
            color: ${isDark ? '#ffffff' : '#0f172a'} !important;
            background: ${isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.06)'} !important;
          }
          .floating-nav-link-btn.is-active {
            color: #ffffff !important;
            background: ${isDark ? '#FF7829' : '#071936'} !important;
            box-shadow: ${isDark ? '0 4px 16px rgba(255, 120, 41, 0.28)' : '0 4px 14px rgba(7, 25, 54, 0.22)'} !important;
            font-weight: 700 !important;
          }
          .floating-nav-link-btn.is-active::after {
            content: "" !important;
            position: absolute !important;
            bottom: -5px !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            width: 52% !important;
            height: 2.5px !important;
            border-radius: 999px !important;
            background: #f97316 !important;
            box-shadow: 0 0 8px rgba(249, 115, 22, 0.7) !important;
          }
          .floating-nav-feat-ai {
            display: inline-flex !important;
            align-items: center !important;
            gap: 6px !important;
            padding: 7px 12px !important;
            border-radius: 9999px !important;
            font-family: 'Space Grotesk', sans-serif !important;
            font-size: 13px !important;
            font-weight: 600 !important;
            line-height: 1 !important;
            white-space: nowrap !important;
            cursor: pointer !important;
            color: ${isDark ? '#f1f5f9' : '#4c1d95'} !important;
            background: ${isDark ? 'rgba(139, 92, 246, 0.12)' : 'rgba(139, 92, 246, 0.09)'} !important;
            border: 1px solid ${isDark ? 'rgba(167, 139, 250, 0.28)' : 'rgba(139, 92, 246, 0.25)'} !important;
            transition: all 0.2s ease !important;
          }
          .floating-nav-feat-expert {
            display: inline-flex !important;
            align-items: center !important;
            gap: 6px !important;
            padding: 7px 12px !important;
            border-radius: 9999px !important;
            font-family: 'Space Grotesk', sans-serif !important;
            font-size: 13px !important;
            font-weight: 600 !important;
            line-height: 1 !important;
            white-space: nowrap !important;
            cursor: pointer !important;
            color: ${isDark ? '#f1f5f9' : '#065f46'} !important;
            background: ${isDark ? 'rgba(16, 185, 129, 0.12)' : 'rgba(16, 185, 129, 0.09)'} !important;
            border: 1px solid ${isDark ? 'rgba(52, 211, 153, 0.28)' : 'rgba(16, 185, 129, 0.26)'} !important;
            transition: all 0.2s ease !important;
          }
          .nav-theme-btn {
            width: 34px !important;
            height: 34px !important;
            border-radius: 50% !important;
            border: 1px solid ${C.border} !important;
            background: ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.04)'} !important;
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            cursor: pointer !important;
          }
          .mobile-top-header { display: none !important; }
        }

        @media (max-width: 768px) {
          .floating-desktop-nav-outer { display: none !important; }
          .mobile-top-header {
            position: fixed !important;
            top: 8px !important;
            left: 12px !important;
            right: 12px !important;
            height: 52px !important;
            border-radius: 999px !important;
            z-index: 200 !important;
            background: ${isDark ? 'rgba(18, 14, 33, 0.86)' : 'rgba(255, 255, 255, 0.90)'} !important;
            backdrop-filter: blur(20px) saturate(180%) !important;
            -webkit-backdrop-filter: blur(20px) saturate(180%) !important;
            border: 1px solid ${isDark ? 'rgba(168, 85, 247, 0.28)' : 'rgba(0, 0, 0, 0.08)'} !important;
            box-shadow: ${isDark ? '0 8px 30px rgba(0,0,0,0.45)' : '0 6px 24px rgba(15,23,42,0.08)'} !important;
            display: flex !important;
            align-items: center !important;
            justify-content: space-between !important;
            padding: 0 14px 0 12px !important;
          }
        }
      `}</style>

      {/* 1. DESKTOP FLOATING GLASSMORPHISM NAVBAR */}
      <div className="floating-desktop-nav-outer">
        <header className={`floating-desktop-nav-container ${isScrolled ? 'is-scrolled' : ''}`}>
          {/* A. Brand Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
            <div
              onClick={() => setPage('home')}
              style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 9,
                  background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: 15,
                  fontFamily: "'Space Grotesk', sans-serif",
                  boxShadow: '0 3px 10px rgba(249, 115, 22, 0.35)',
                }}
              >
                Gz
              </div>
              <span style={{ fontWeight: 800, fontSize: 16.5, color: C.navy, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}>
                GenZ<span style={{ color: '#f97316' }}>prep</span>
              </span>
            </div>
            <span
              aria-hidden="true"
              style={{ width: 1, height: 22, background: isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.12)' }}
            />
          </div>

          {/* B. Middle Navigation Links */}
          <nav className="floating-nav-middle-wrap" aria-label="Primary Navigation">
            {/* 1. Home */}
            <button
              type="button"
              onClick={() => setPage('home')}
              className={`floating-nav-link-btn ${isHomeActive ? 'is-active' : ''}`}
            >
              <HouseIcon size={14} color="currentColor" />
              <span>Home</span>
            </button>

            {/* 2. Placement Dropdown (IBM Active) */}
            <div ref={placementRef} style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => {
                  setPlacementDropdownOpen((p) => !p);
                  setPracticeDropdownOpen(false);
                  setMoreDropdownOpen(false);
                }}
                className={`floating-nav-link-btn ${isPlacementActive || placementDropdownOpen ? 'is-active' : ''}`}
                aria-haspopup="true"
                aria-expanded={placementDropdownOpen}
              >
                <BriefcaseIcon size={14} color="currentColor" />
                <span>Placement</span>
                <span style={{ fontSize: 9, transition: 'transform 0.2s ease', transform: placementDropdownOpen ? 'rotate(180deg)' : 'none' }}>▾</span>
              </button>

              {placementDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 12px)',
                    left: 0,
                    width: 310,
                    background: isDark ? 'rgba(10, 16, 32, 0.97)' : 'rgba(255, 255, 255, 0.98)',
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : C.border}`,
                    borderRadius: 16,
                    boxShadow: isDark ? '0 18px 44px rgba(0, 0, 0, 0.72)' : '0 14px 38px rgba(15, 23, 42, 0.14)',
                    padding: 8,
                    zIndex: 350,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 3,
                  }}
                >
                  <div style={{ padding: '4px 8px 6px', fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: C.textMut }}>
                    Company Placement Tracks
                  </div>
                  {PLACEMENT_COMPANIES.map((comp) => {
                    const isIbm = comp.id === 'ibm';
                    const isCompActive = isIbm && page === 'ibm';
                    return (
                      <button
                        key={comp.id}
                        type="button"
                        onClick={() => {
                          if (isIbm) setPage('ibm');
                          setPlacementDropdownOpen(false);
                        }}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 10,
                          padding: '8px 10px',
                          borderRadius: 10,
                          background: isCompActive ? (isDark ? 'rgba(249, 115, 22, 0.16)' : 'rgba(249, 115, 22, 0.1)') : 'transparent',
                          border: `1px solid ${isCompActive ? 'rgba(249, 115, 22, 0.45)' : 'transparent'}`,
                          cursor: isIbm ? 'pointer' : 'default',
                          opacity: isIbm ? 1 : 0.55,
                          textAlign: 'left',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
                          <span
                            style={{
                              width: 28,
                              height: 28,
                              borderRadius: 8,
                              background: `${comp.color}22`,
                              border: `1px solid ${comp.color}55`,
                              color: comp.color,
                              fontSize: 10.5,
                              fontWeight: 800,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            {comp.icon}
                          </span>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: 13, fontWeight: 700, color: C.navy }}>{comp.name}</div>
                            <div style={{ fontSize: 11, color: C.textMut, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {comp.sub}
                            </div>
                          </div>
                        </div>
                        <span
                          style={{
                            fontSize: 10,
                            fontWeight: 800,
                            padding: '2px 7px',
                            borderRadius: 999,
                            background: isIbm ? 'rgba(16, 185, 129, 0.15)' : (isDark ? 'rgba(255,255,255,0.06)' : '#f1f5f9'),
                            color: isIbm ? '#10b981' : C.textMut,
                            flexShrink: 0,
                          }}
                        >
                          {isIbm ? 'LIVE' : 'SANDBOX'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 3. Practice Dropdown */}
            <div ref={practiceRef} style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => {
                  setPracticeDropdownOpen((p) => !p);
                  setPlacementDropdownOpen(false);
                  setMoreDropdownOpen(false);
                }}
                className={`floating-nav-link-btn ${isPracticeActive || practiceDropdownOpen ? 'is-active' : ''}`}
              >
                <BookOpenIcon size={14} color="currentColor" />
                <span>Practice</span>
                <span style={{ fontSize: 9 }}>▾</span>
              </button>
              {practiceDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 12px)',
                    left: 0,
                    width: 245,
                    background: isDark ? 'rgba(10, 16, 32, 0.97)' : 'rgba(255, 255, 255, 0.98)',
                    border: `1px solid ${C.border}`,
                    borderRadius: 16,
                    padding: 8,
                    boxShadow: isDark ? '0 18px 44px rgba(0, 0, 0, 0.72)' : '0 14px 38px rgba(15, 23, 42, 0.14)',
                    zIndex: 350,
                  }}
                >
                  {PRACTICE_DROPDOWN_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 10, opacity: 0.6 }}>
                        <Icon size={15} color={C.textMid} />
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 700, color: C.navy }}>{item.label}</div>
                          <div style={{ fontSize: 11, color: C.textMut }}>{item.sub}</div>
                        </div>
                      </div>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => {
                      setPage('digit-challenge');
                      setPracticeDropdownOpen(false);
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '8px 10px',
                      border: 'none',
                      borderRadius: 10,
                      background: isPracticeActive ? (isDark ? 'rgba(249,115,22,0.16)' : '#fff7ed') : 'transparent',
                      color: C.navy,
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ width: 15, textAlign: 'center', color: C.brand }}>⚡</span>
                    <span>
                      <span style={{ display: 'block', fontSize: 13, fontWeight: 700 }}>Digit Challenge</span>
                      <span style={{ display: 'block', fontSize: 11, color: C.textMut }}>Timed arithmetic puzzle sprint</span>
                    </span>
                  </button>
                </div>
              )}
            </div>

            {/* 4. Notes */}
            <button type="button" className="floating-nav-link-btn" style={{ opacity: 0.75 }}>
              <FileTextIcon size={14} color="currentColor" />
              <span>Notes</span>
            </button>

            {/* 5. Internship (Featured Purple Pill) */}
            <button type="button" className="floating-nav-feat-ai">
              <BriefcaseIcon size={13} color="#a855f7" />
              <span>Internship</span>
            </button>

            {/* 6. Expert Interview (Featured Emerald Pill) */}
            <button type="button" className="floating-nav-feat-expert">
              <UsersGroupIcon size={14} color="#10b981" />
              <span>Expert Interview</span>
            </button>

            {/* 7. Dashboard */}
            <button type="button" className="floating-nav-link-btn" style={{ opacity: 0.75 }}>
              <LayoutDashboardIcon size={14} color="currentColor" />
              <span>Dashboard</span>
            </button>

            {/* 8. More Dropdown */}
            <div ref={moreRef} style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => {
                  setMoreDropdownOpen((p) => !p);
                  setPlacementDropdownOpen(false);
                  setPracticeDropdownOpen(false);
                }}
                className="floating-nav-link-btn"
              >
                <GridFourIcon size={14} color="currentColor" />
                <span>More</span>
                <span style={{ fontSize: 9 }}>▾</span>
              </button>
              {moreDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 10px)',
                    right: 0,
                    minWidth: 205,
                    background: isDark ? 'rgba(5, 13, 28, 0.96)' : 'rgba(255, 255, 255, 0.98)',
                    border: `1px solid ${C.border}`,
                    borderRadius: 16,
                    padding: 6,
                    boxShadow: isDark ? '0 16px 40px rgba(0,0,0,0.65)' : '0 12px 36px rgba(0,16,48,0.12)',
                    zIndex: 350,
                  }}
                >
                  {MORE_DROPDOWN_LINKS.map((item) => (
                    <div key={item.id} style={{ padding: '8px 12px', fontSize: 13, color: C.textMid, opacity: 0.65 }}>
                      {item.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* C. Right Side Controls (Streak, Theme, Install, Sign In) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '5px 11px',
                borderRadius: 9999,
                background: 'rgba(245, 158, 11, 0.15)',
                border: '1px solid rgba(245, 158, 11, 0.45)',
                color: '#f59e0b',
                fontSize: 12.5,
                fontWeight: 800,
              }}
            >
              <span style={{ fontSize: 13 }}>🔥</span>
              <span>1</span>
            </div>

            <button type="button" onClick={toggle} className="nav-theme-btn" aria-label="Toggle theme">
              {isDark ? <SunIcon size={16} color="#fbbf24" /> : <MoonIcon size={16} color="#A879FF" />}
            </button>

            <button
              type="button"
              style={{
                padding: '7px 15px',
                borderRadius: 9999,
                border: 'none',
                background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                color: '#ffffff',
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 12.5,
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 4px 16px rgba(249, 115, 22, 0.42)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                whiteSpace: 'nowrap',
              }}
            >
              <span>Sign In</span>
              <span>→</span>
            </button>
          </div>
        </header>
      </div>

      {/* 2. MOBILE TOP HEADER (<= 768px) */}
      <header className="mobile-top-header">
        <div onClick={() => setPage('home')} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 800,
              fontSize: 13,
            }}
          >
            Gz
          </div>
          <span style={{ fontWeight: 800, fontSize: 15.5, color: C.navy, fontFamily: "'Space Grotesk', sans-serif" }}>
            GenZ<span style={{ color: '#f97316' }}>prep</span>
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <button
            type="button"
            onClick={toggle}
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              border: `1px solid ${C.border}`,
              background: isDark ? 'rgba(255,255,255,0.06)' : '#f8fafc',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {isDark ? <SunIcon size={15} color="#fbbf24" /> : <MoonIcon size={15} color="#A879FF" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((m) => !m)}
            style={{
              padding: '6px 11px',
              borderRadius: 999,
              border: `1px solid ${C.border}`,
              background: isDark ? 'rgba(255,255,255,0.06)' : '#f8fafc',
              color: C.navy,
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Placement ▾
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 66,
            left: 12,
            right: 12,
            zIndex: 210,
            background: C.bgCard,
            border: `1px solid ${C.border}`,
            borderRadius: 14,
            padding: 10,
            boxShadow: '0 12px 32px rgba(0,0,0,0.22)',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          <button
            type="button"
            onClick={() => {
              setPage('home');
              setMobileMenuOpen(false);
            }}
            style={{
              textAlign: 'left',
              padding: '9px 12px',
              borderRadius: 9,
              border: 'none',
              background: page === 'home' ? (isDark ? 'rgba(249,115,22,0.16)' : '#fff7ed') : 'transparent',
              color: C.navy,
              fontWeight: 700,
              fontSize: 13.5,
              cursor: 'pointer',
            }}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => {
              setPage('ibm');
              setMobileMenuOpen(false);
            }}
            style={{
              textAlign: 'left',
              padding: '9px 12px',
              borderRadius: 9,
              border: 'none',
              background: page === 'ibm' ? (isDark ? 'rgba(0,150,166,0.16)' : '#e0f7fa') : 'transparent',
              color: page === 'ibm' ? '#0096a6' : C.navy,
              fontWeight: 700,
              fontSize: 13.5,
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span>Placement Track → IBM</span>
            <span style={{ fontSize: 10, fontWeight: 800, color: '#10b981' }}>LIVE</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPage('digit-challenge');
              setMobileMenuOpen(false);
            }}
            style={{
              textAlign: 'left',
              padding: '9px 12px',
              borderRadius: 9,
              border: 'none',
              background: page === 'digit-challenge' ? (isDark ? 'rgba(249,115,22,0.16)' : '#fff7ed') : 'transparent',
              color: C.navy,
              fontWeight: 700,
              fontSize: 13.5,
              cursor: 'pointer',
            }}
          >
            Practice → Digit Challenge
          </button>
        </div>
      )}
    </>
  );
}
