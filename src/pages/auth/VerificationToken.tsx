import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import AuthLayout from '../../components/auth-layout/AuthLayout';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { resendVerification, verifyEmail } from '../../api/authApi';
import { readApiMessage } from '../../utils/apiError';

const VerificationToken = (): JSX.Element => {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState(searchParams.get('email') ?? '');
  const [token, setToken] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      await verifyEmail(email, token);
      navigate(ROUTE_PATHS.SIGN_IN);
    } catch (caught) {
      setError(readApiMessage(caught, 'The verification code is invalid or expired.'));
    } finally {
      setBusy(false);
    }
  };

  const handleResend = async () => {
    setBusy(true);
    setError('');
    try {
      const { data } = await resendVerification(email);
      setMessage(data.message);
    } catch (caught) {
      setError(readApiMessage(caught, 'The verification email could not be sent.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout
      title="Verify email"
      subtitle="Login stays closed until this code is confirmed. If SMTP is not set, the code is in rentline-outbox.txt."
    >
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" value={email} onChange={event => setEmail(event.target.value)} required />
        </label>
        <label>
          Verification code
          <input value={token} onChange={event => setToken(event.target.value)} required />
        </label>
        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}
        <button type="submit" disabled={busy || !email || !token}>
          Verify
        </button>
      </form>
      <button type="button" className="secondary" onClick={handleResend} disabled={busy || !email}>
        Resend code
      </button>
      <p className="return-link">
        <Link to={ROUTE_PATHS.SIGN_IN}>Return to sign in</Link>
      </p>
    </AuthLayout>
  );
};

export default VerificationToken;
