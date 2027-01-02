import { useState } from 'react';
import { useTheme } from './providers/ThemeContext';
import { Navbar } from './components/Navbar';
import { IBMOptions } from './pages/IBM/IBMOptions';
import { DigitChallenge } from './pages/DigitChallenge/DigitChallenge';

export default function App() {
  const { C } = useTheme();
  const [page, setPage] = useState('ibm'); // 'home' | 'ibm' | 'digit-challenge'

  return (
    <div style={{ minHeight: '100vh', background: C.bg, color: C.text, paddingTop: 76 }}>
      <Navbar page={page} setPage={setPage} />

      {page === 'ibm' ? (
        <IBMOptions setPage={setPage} onBack={() => setPage('home')} />
      ) : page === 'digit-challenge' ? (
        <DigitChallenge onBack={() => setPage('home')} />
      ) : (
        <div style={{ maxWidth: 960, margin: '48px auto', padding: '0 16px', textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 800, color: C.navy, marginBottom: 10 }}>
            GenZprep Placement Track Sandbox
          </h1>
          <p style={{ fontSize: 14, color: C.textMid, marginBottom: 22 }}>
            Use <strong>Placement → IBM</strong> in the top navbar (or click below) to open the IBM Track page.
          </p>
          <button
            onClick={() => setPage('ibm')}
            style={{
              padding: '10px 20px',
              borderRadius: 10,
              border: 'none',
              background: C.brandAccent || '#F97316',
              color: '#fff',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Open IBM Track →
          </button>
        </div>
      )}
    </div>
  );
}
