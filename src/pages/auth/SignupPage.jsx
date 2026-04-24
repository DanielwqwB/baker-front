import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth';
import { FormInput, PrimaryButton, Alert, BackButton, LinkButton, PasswordStrength, Icon } from '../../components/ui';

const STUDENT_GRADES = ['Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

export default function SignupPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState('Student');
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    password: '', confirm: '',
    grade_level: '', section: '',
    specialization: '', department: '',
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [terms, setTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (field) => (e) => {
    setForm(p => ({ ...p, [field]: e.target.value }));
    setErrors(p => ({ ...p, [field]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'First name is required.';
    if (!form.lastName.trim()) e.lastName = 'Last name is required.';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address.';
    if (form.password.length < 8) e.password = 'Minimum 8 characters required.';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match.';
    if (!terms) e.terms = 'You must agree to the terms.';
    return e;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setApiError('');
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);

    const payload = {
      full_name: `${form.firstName} ${form.lastName}`,
      email: form.email,
      password: form.password,
      role,
      ...(role === 'Student'
        ? { grade_level: form.grade_level, section: form.section }
        : { specialization: form.specialization, department: form.department }),
    };

    try {
      await authApi.register(payload);
      setSuccess(true);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={{ textAlign: 'center', padding: '32px 0' }}>
        <div style={{ width: 72, height: 72, background: 'var(--brand-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
        <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>Account created!</h3>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: 300, margin: '0 auto 28px' }}>
          Welcome to Baker LMS! Check your inbox for a welcome email and start learning today.
        </p>
        <PrimaryButton onClick={() => navigate('/login')} style={{ maxWidth: 220, margin: '0 auto' }}>
          Sign in now
        </PrimaryButton>
      </div>
    );
  }

  return (
    <>
      <BackButton onClick={() => navigate('/login')} label="Back to sign in" />

      <div style={{ marginBottom: 36 }}>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--brand)', marginBottom: 8 }}>Join Baker LMS</p>
        <h2 style={{ fontSize: 28, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.5px' }}>Create your account</h2>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.6 }}>Start your learning journey today.</p>
      </div>

      <Alert type="error" message={apiError} />

      {/* Role selector */}
      <div style={{ marginBottom: 6 }}>
        <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--text)', marginBottom: 8 }}>I am a</label>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
        {[
          { value: 'Student', icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
          )},
          { value: 'Teacher', icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          )},
        ].map(({ value, icon }) => (
          <button key={value} type="button" onClick={() => setRole(value)}
            style={{
              height: 52, borderRadius: 10, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              fontFamily: 'inherit', fontSize: 14, fontWeight: 500,
              transition: 'all 0.2s',
              border: `1.5px solid ${role === value ? 'var(--brand)' : 'var(--border)'}`,
              background: role === value ? 'var(--brand-light)' : 'var(--input-bg)',
              color: role === value ? 'var(--brand-dark)' : 'var(--text-muted)',
            }}
          >
            {icon} {value}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <FormInput label="First name" id="firstName" placeholder="Juan" value={form.firstName} onChange={set('firstName')} icon={Icon.User} error={errors.firstName} />
          <FormInput label="Last name" id="lastName" placeholder="dela Cruz" value={form.lastName} onChange={set('lastName')} icon={Icon.User} error={errors.lastName} />
        </div>

        <FormInput label="Email address" type="email" id="signup-email" placeholder="you@example.com" value={form.email} onChange={set('email')} icon={Icon.Mail} error={errors.email} autoComplete="email" />

        <div style={{ marginBottom: 18 }}>
          <FormInput label="Password" type="password" id="signup-pass" placeholder="Min. 8 characters" value={form.password} onChange={set('password')} icon={Icon.Lock} error={errors.password} autoComplete="new-password" />
          <PasswordStrength password={form.password} />
        </div>

        <FormInput label="Confirm password" type="password" id="signup-confirm" placeholder="Repeat your password" value={form.confirm} onChange={set('confirm')} icon={Icon.Lock} error={errors.confirm} autoComplete="new-password" />

        {/* Conditional fields */}
        {role === 'Student' ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--text)', marginBottom: 6 }}>Grade level</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', display: 'flex', pointerEvents: 'none' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                </span>
                <select value={form.grade_level} onChange={set('grade_level')}
                  style={{ width: '100%', height: 44, background: 'var(--input-bg)', border: '1.5px solid var(--border)', borderRadius: 10, fontFamily: 'inherit', fontSize: 14, color: form.grade_level ? 'var(--text)' : 'var(--text-muted)', padding: '0 14px 0 38px', outline: 'none', appearance: 'none', cursor: 'pointer' }}>
                  <option value="">Select grade</option>
                  {STUDENT_GRADES.map(g => <option key={g}>{g}</option>)}
                </select>
              </div>
            </div>
            <FormInput label="Section" id="section" placeholder="e.g. Sampaguita" value={form.section} onChange={set('section')} icon={Icon.Grid} />
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <FormInput label="Specialization" id="spec" placeholder="e.g. Mathematics" value={form.specialization} onChange={set('specialization')} icon={Icon.Wifi} />
            <FormInput label="Department" id="dept" placeholder="e.g. Science" value={form.department} onChange={set('department')} icon={Icon.Grid} />
          </div>
        )}

        {/* Terms */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 20 }}>
          <input type="checkbox" id="terms" checked={terms} onChange={e => { setTerms(e.target.checked); setErrors(p => ({ ...p, terms: '' })); }}
            style={{ width: 16, height: 16, flexShrink: 0, marginTop: 2, cursor: 'pointer', accentColor: 'var(--brand)' }} />
          <label htmlFor="terms" style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5, cursor: 'pointer' }}>
            I agree to the{' '}
            <a href="#" style={{ color: 'var(--brand-dark)', fontWeight: 500 }}>Terms of Service</a>
            {' '}and{' '}
            <a href="#" style={{ color: 'var(--brand-dark)', fontWeight: 500 }}>Privacy Policy</a>
          </label>
        </div>
        {errors.terms && <p style={{ fontSize: 12, color: 'var(--error)', marginTop: -14, marginBottom: 12 }}>{errors.terms}</p>}

        <PrimaryButton loading={loading} type="submit">Create account</PrimaryButton>
      </form>

      <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--text-muted)', marginTop: 24 }}>
        Already have an account?{' '}
        <LinkButton onClick={() => navigate('/login')}>Sign in</LinkButton>
      </p>
    </>
  );
}
