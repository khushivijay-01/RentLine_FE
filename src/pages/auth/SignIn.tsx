import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/auth-layout/AuthLayout';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { STAY_SIGNED_IN } from '../../constants/common';
import { signInUser } from '../../services/auth.service';
import { readApiMessage } from '../../utils/apiError';
import { signInErrorField } from '../../utils/passwordValidation';

const SignIn = (): JSX.Element => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setFieldErrors({});
    try {
      await signInUser({ email, password }, rememberMe);
      navigate(ROUTE_PATHS.APP_DASHBOARD);
    } catch (caught) {
      const message = readApiMessage(caught, 'Sign in failed. Please try again.');
      const field = signInErrorField(message);
      if (field) setFieldErrors({ [field]: message });
      else setError(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Welcome to RentLine" subtitle="Sign in to open the screens for your role.">
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" value={email} onChange={event => { setEmail(event.target.value); setFieldErrors({}); }} required aria-invalid={!!fieldErrors.email} />
          {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={event => { setPassword(event.target.value); setFieldErrors({}); }} required aria-invalid={!!fieldErrors.password} />
          {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
        </label>
        <p className="forgot-password">
          <Link to={ROUTE_PATHS.FORGOT_PASSWORD}>Forgot password</Link>
        </p>
        <label className="remember">
          <input type="checkbox" checked={rememberMe} onChange={event => setRememberMe(event.target.checked)} />
          {STAY_SIGNED_IN}
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={busy || !email || !password}>
          Sign in
        </button>
      </form>
      <p className="bottom-text">
        Need an account? <Link to={ROUTE_PATHS.SIGN_UP}>Sign up</Link>
      </p>
      <p className="bottom-text">
        Have a verification code? <Link to={ROUTE_PATHS.VERIFICATION_TOKEN}>Verify email</Link>
      </p>
      <p className="bottom-text">
        Have an invitation? <Link to={ROUTE_PATHS.INVITATION_TOKEN}>Accept invitation</Link>
      </p>
    </AuthLayout>
  );
};

export default SignIn;
