import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth';
import { FormInput, PrimaryButton, Alert, LinkButton, Icon } from '../../components/ui';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!email || !/\S+@\S+\.\S+/.test(email)) e.email = 'Please enter a valid email address.';
    if (!password) e.password = 'Password is required.';
    return e;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setApiError('');
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    try {
      const data = await authApi.login(email, password);
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      navigate('/dashboard');
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div style={{ marginBottom: 36 }}>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--brand)', marginBottom: 8 }}>Welcome back</p>
        <h2 style={{ fontSize: 28, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.5px' }}>Sign in to your account</h2>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.6 }}>Access your courses, badges, and learning progress.</p>
      </div>

      <Alert type="error" message={apiError} />

      <form onSubmit={handleSubmit} noValidate>
        <FormInput
          label="Email address"
          type="email"
          id="login-email"
          placeholder="you@example.com"
          value={email}
          onChange={e => { setEmail(e.target.value); setErrors(p => ({ ...p, email: '' })); }}
          icon={Icon.Mail}
          error={errors.email}
          autoComplete="email"
        />

        <FormInput
          label="Password"
          type="password"
          id="login-password"
          placeholder="Enter your password"
          value={password}
          onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: '' })); }}
          icon={Icon.Lock}
          error={errors.password}
          autoComplete="current-password"
        />

        <div style={{ textAlign: 'right', marginTop: -10, marginBottom: 18 }}>
          <LinkButton onClick={() => navigate('/forgot-password')}>Forgot password?</LinkButton>
        </div>

        <PrimaryButton loading={loading} type="submit">Sign in</PrimaryButton>
      </form>

      <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--text-muted)', marginTop: 24 }}>
        Don't have an account?{' '}
        <LinkButton onClick={() => navigate('/signup')}>Create one</LinkButton>
      </p>
    </>
  );
}
