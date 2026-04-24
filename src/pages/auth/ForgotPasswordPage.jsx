import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth';
import { FormInput, PrimaryButton, Alert, BackButton, LinkButton, Icon } from '../../components/ui';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setApiError('');
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setErrors({ email: 'Enter a valid email address.' }); return;
    }
    setErrors({});
    setLoading(true);
    try {
      await authApi.forgotPassword(email);
      setSent(true);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div style={{ textAlign: 'center', padding: '32px 0' }}>
        <div style={{ width: 72, height: 72, background: 'var(--brand-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
        </div>
        <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>Check your inbox</h3>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: 300, margin: '0 auto 8px' }}>
          We've sent a password reset link to
        </p>
        <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--brand-dark)', marginBottom: 24 }}>{email}</p>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 32 }}>The link expires in 1 hour. Didn't receive it?{' '}
          <LinkButton onClick={() => setSent(false)}>Resend</LinkButton>
        </p>
        <PrimaryButton onClick={() => navigate('/login')} style={{ maxWidth: 220, margin: '0 auto' }}>
          Back to sign in
        </PrimaryButton>
      </div>
    );
  }

  return (
    <>
      <BackButton onClick={() => navigate('/login')} label="Back to sign in" />

      <div style={{ marginBottom: 36 }}>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--brand)', marginBottom: 8 }}>Account recovery</p>
        <h2 style={{ fontSize: 28, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.5px' }}>Forgot your password?</h2>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.6 }}>
          Enter your registered email and we'll send you a reset link.
        </p>
      </div>

      <Alert type="error" message={apiError} />

      <form onSubmit={handleSubmit} noValidate>
        <FormInput
          label="Email address"
          type="email"
          id="forgot-email"
          placeholder="you@example.com"
          value={email}
          onChange={e => { setEmail(e.target.value); setErrors({}); }}
          icon={Icon.Mail}
          error={errors.email}
          autoComplete="email"
        />
        <PrimaryButton loading={loading} type="submit">Send reset link</PrimaryButton>
      </form>

      <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--text-muted)', marginTop: 24 }}>
        Remember it now?{' '}
        <LinkButton onClick={() => navigate('/login')}>Sign in</LinkButton>
      </p>
    </>
  );
}
