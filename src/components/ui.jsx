import { useState } from 'react';

// ── Icons ──────────────────────────────────────────────────────────────────
export const Icon = {
  Mail: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  ),
  Lock: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  ),
  User: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  Eye: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  EyeOff: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  ),
  AlertCircle: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  ),
  CheckCircle: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  ),
  ArrowLeft: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6"/>
    </svg>
  ),
  Layers: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2"/>
      <polyline points="2 17 12 22 22 17"/>
      <polyline points="2 12 12 17 22 12"/>
    </svg>
  ),
  Phone: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.6 3.42 2 2 0 0 1 3.58 1.2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.74a16 16 0 0 0 6.35 6.35l.86-.86a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  ),
  Grid: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
      <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
    </svg>
  ),
  Wifi: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/>
    </svg>
  ),
};

// ── FormInput ──────────────────────────────────────────────────────────────
export const FormInput = ({
  label, type = 'text', id, placeholder, value, onChange,
  icon: IconComp, error, autoComplete,
}) => {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (show ? 'text' : 'password') : type;

  return (
    <div style={{ marginBottom: 18 }}>
      {label && (
        <label htmlFor={id} style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--text)', marginBottom: 6 }}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {IconComp && (
          <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: error ? 'var(--error)' : 'var(--text-muted)', pointerEvents: 'none', display: 'flex' }}>
            <IconComp />
          </span>
        )}
        <input
          id={id}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          style={{
            width: '100%', height: 44,
            background: error ? '#fff5f5' : 'var(--input-bg)',
            border: `1.5px solid ${error ? 'var(--error)' : 'var(--border)'}`,
            borderRadius: 10,
            fontFamily: 'inherit', fontSize: 14, color: 'var(--text)',
            padding: IconComp ? '0 40px 0 38px' : '0 14px',
            outline: 'none',
            transition: 'border-color 0.2s, box-shadow 0.2s',
          }}
          onFocus={e => { e.target.style.borderColor = error ? 'var(--error)' : 'var(--brand)'; e.target.style.boxShadow = `0 0 0 3px ${error ? 'rgba(226,75,74,0.1)' : 'rgba(29,158,117,0.12)'}`; e.target.style.background = '#fff'; }}
          onBlur={e => { e.target.style.borderColor = error ? 'var(--error)' : 'var(--border)'; e.target.style.boxShadow = 'none'; e.target.style.background = error ? '#fff5f5' : 'var(--input-bg)'; }}
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(s => !s)}
            style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', padding: 4 }}>
            {show ? <Icon.EyeOff /> : <Icon.Eye />}
          </button>
        )}
      </div>
      {error && (
        <p style={{ fontSize: 12, color: 'var(--error)', marginTop: 5, display: 'flex', alignItems: 'center', gap: 4 }}>
          <Icon.AlertCircle /> {error}
        </p>
      )}
    </div>
  );
};

// ── Alert ──────────────────────────────────────────────────────────────────
export const Alert = ({ type = 'error', message }) => {
  if (!message) return null;
  const isError = type === 'error';
  return (
    <div style={{
      padding: '12px 16px', borderRadius: 10, fontSize: 13, marginBottom: 20,
      display: 'flex', alignItems: 'flex-start', gap: 10, lineHeight: 1.5,
      background: isError ? '#FCEBEB' : '#E1F5EE',
      color: isError ? '#A32D2D' : '#085041',
      border: `1px solid ${isError ? '#F09595' : '#5DCAA5'}`,
    }}>
      {isError ? <Icon.AlertCircle /> : <Icon.CheckCircle />}
      <span>{message}</span>
    </div>
  );
};

// ── PrimaryButton ──────────────────────────────────────────────────────────
export const PrimaryButton = ({ children, onClick, loading, type = 'button', style: extraStyle }) => (
  <button type={type} onClick={onClick} disabled={loading}
    style={{
      width: '100%', height: 48, background: loading ? 'var(--brand-dark)' : 'var(--brand)',
      color: '#fff', border: 'none', borderRadius: 10,
      fontFamily: 'inherit', fontSize: 15, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      transition: 'background 0.2s, transform 0.1s, box-shadow 0.2s',
      marginTop: 8, opacity: loading ? 0.8 : 1,
      ...extraStyle,
    }}
    onMouseEnter={e => { if (!loading) { e.target.style.background = 'var(--brand-dark)'; e.target.style.boxShadow = '0 4px 16px rgba(29,158,117,0.35)'; } }}
    onMouseLeave={e => { e.target.style.background = loading ? 'var(--brand-dark)' : 'var(--brand)'; e.target.style.boxShadow = 'none'; }}
    onMouseDown={e => { if (!loading) e.target.style.transform = 'scale(0.99)'; }}
    onMouseUp={e => { e.target.style.transform = 'scale(1)'; }}
  >
    {loading
      ? <><Spinner /> <span>Please wait…</span></>
      : children
    }
  </button>
);

const Spinner = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{ animation: 'spin 0.7s linear infinite' }}>
    <circle cx="12" cy="12" r="10" strokeOpacity="0.3"/>
    <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"/>
  </svg>
);

// ── BackButton ─────────────────────────────────────────────────────────────
export const BackButton = ({ onClick, label = 'Back' }) => (
  <button onClick={onClick} type="button"
    style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-muted)', fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', marginBottom: 24, padding: 0, transition: 'color 0.2s' }}
    onMouseEnter={e => e.currentTarget.style.color = 'var(--brand-dark)'}
    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
  >
    <Icon.ArrowLeft /> {label}
  </button>
);

// ── LinkButton ─────────────────────────────────────────────────────────────
export const LinkButton = ({ onClick, children }) => (
  <button onClick={onClick} type="button"
    style={{ color: 'var(--brand-dark)', fontWeight: 600, textDecoration: 'none', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 'inherit', padding: 0 }}
    onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
    onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
  >
    {children}
  </button>
);

// ── PasswordStrength ───────────────────────────────────────────────────────
export const PasswordStrength = ({ password }) => {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const colors = ['var(--border)', '#E24B4A', '#EF9F27', '#1D9E75', '#085041'];
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];

  if (!password) return null;

  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: 'flex', gap: 4 }}>
        {[0, 1, 2, 3].map(i => (
          <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i < score ? colors[score] : 'var(--border)', transition: 'background 0.3s' }} />
        ))}
      </div>
      <p style={{ fontSize: 11, color: colors[score], marginTop: 4, textAlign: 'right' }}>{labels[score]}</p>
    </div>
  );
};
