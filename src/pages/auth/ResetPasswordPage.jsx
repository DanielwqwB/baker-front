import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { authApi } from '../../api/auth';
import { FormInput, PrimaryButton, Alert, PasswordStrength, Icon } from '../../components/ui';

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!token) navigate('/forgot-password');
  }, [token, navigate]);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setApiError('');
    const errs = {};
    if (password.length < 8) errs.password = 'Minimum 8 characters required.';
    if (password !== confirm) errs.confirm = 'Passwords do not match.';
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      await authApi.resetPassword(token, password);
      setDone(true);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div style={{ textAlign: 'center', padding: '32px 0' }}>
        <div style={{ width: 72, height: 72, background: 'var(--brand-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        </div>
        <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>Password updated!</h3>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: 300, margin: '0 auto 28px' }}>
          Your password has been reset successfully. You can now sign in with your new password.
        </p>
        <PrimaryButton onClick={() => navigate('/login')} style={{ maxWidth: 220, margin: '0 auto' }}>
          Sign in
        </PrimaryButton>
      </div>
    );
  }

  return (
    <>
      <div style={{ marginBottom: 36 }}>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--brand)', marginBottom: 8 }}>New password</p>
        <h2 style={{ fontSize: 28, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.5px' }}>Reset your password</h2>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.6 }}>
          Choose a strong password for your account.
        </p>
      </div>

      <Alert type="error" message={apiError} />

      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: 18 }}>
          <FormInput
            label="New password"
            type="password"
            id="new-password"
            placeholder="Min. 8 characters"
            value={password}
            onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: '' })); }}
            icon={Icon.Lock}
            error={errors.password}
            autoComplete="new-password"
          />
          <PasswordStrength password={password} />
        </div>

        <FormInput
          label="Confirm new password"
          type="password"
          id="confirm-password"
          placeholder="Repeat your password"
          value={confirm}
          onChange={e => { setConfirm(e.target.value); setErrors(p => ({ ...p, confirm: '' })); }}
          icon={Icon.Lock}
          error={errors.confirm}
          autoComplete="new-password"
        />

        <PrimaryButton loading={loading} type="submit">Update password</PrimaryButton>
      </form>
    </>
  );
}
