export default function AmoxkinLogo({ size = 'md', showTagline = true, horizontal = false }) {
  const cfg = {
    sm:  { svg: 36, text: 16, tag: 9 },
    md:  { svg: 52, text: 22, tag: 10 },
    lg:  { svg: 72, text: 30, tag: 12 },
    xl:  { svg: 96, text: 40, tag: 14 },
  }[size] || { svg: 52, text: 22, tag: 10 };

  const logo = (
    <svg width={cfg.svg} height={cfg.svg} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer circle arc */}
      <path d="M 30 2 A 28 28 0 1 1 2 30" stroke="#1B3A6B" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      {/* A — left leg */}
      <line x1="8" y1="49" x2="23" y2="13" stroke="#1B3A6B" strokeWidth="3.5" strokeLinecap="round"/>
      {/* A — right leg */}
      <line x1="23" y1="13" x2="38" y2="49" stroke="#1B3A6B" strokeWidth="3.5" strokeLinecap="round"/>
      {/* A — crossbar */}
      <line x1="13" y1="37" x2="33" y2="37" stroke="#1B3A6B" strokeWidth="2.5" strokeLinecap="round"/>
      {/* Bar chart inside A */}
      <rect x="16" y="40" width="3.5" height="7" rx="0.5" fill="#1B3A6B"/>
      <rect x="21" y="36" width="3.5" height="11" rx="0.5" fill="#6B7280"/>
      <rect x="26" y="32" width="3.5" height="15" rx="0.5" fill="#1B3A6B"/>
      {/* K — vertical */}
      <line x1="40" y1="13" x2="40" y2="49" stroke="#6B7280" strokeWidth="3.5" strokeLinecap="round"/>
      {/* K — upper diagonal */}
      <line x1="40" y1="31" x2="53" y2="13" stroke="#6B7280" strokeWidth="3" strokeLinecap="round"/>
      {/* K — lower diagonal */}
      <line x1="40" y1="31" x2="55" y2="49" stroke="#6B7280" strokeWidth="3" strokeLinecap="round"/>
      {/* Arrow swoosh */}
      <path d="M 18 54 Q 36 62 54 42" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" fill="none"/>
      <polyline points="54,42 50,45 56,47" stroke="#3B82F6" strokeWidth="1.8" strokeLinejoin="round" fill="none"/>
    </svg>
  );

  const text = (
    <div style={{ lineHeight: 1 }}>
      <span style={{ fontSize: cfg.text, fontWeight: 700, color: '#1B3A6B', fontFamily: 'Georgia, serif', letterSpacing: '-0.5px' }}>
        Amox
      </span>
      <span style={{ fontSize: cfg.text, fontWeight: 700, color: '#6B7280', fontFamily: 'Georgia, serif', letterSpacing: '-0.5px' }}>
        Kin
      </span>
    </div>
  );

  const tagline = showTagline && (
    <div style={{
      fontSize: cfg.tag,
      color: '#9CA3AF',
      letterSpacing: '1.5px',
      fontFamily: 'sans-serif',
      marginTop: '4px',
    }}>
      — ANÁLISIS • ESTRATEGIA • CRECIMIENTO —
    </div>
  );

  if (horizontal) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {logo}
        <div>
          {text}
          {tagline}
        </div>
      </div>
    );
  }

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '6px' }}>
        {logo}
        {text}
      </div>
      {tagline}
    </div>
  );
}
