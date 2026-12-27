import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/auth-layout/AuthLayout';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { RETURN_TO_SIGN_IN } from '../../constants/common';
import { passwordReset } from '../../api/authApi';
import { readApiMessage } from '../../utils/apiError';

const ForgotPassword = (): JSX.Element => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await passwordReset(email);
      navigate(`${ROUTE_PATHS.FORGOT_PASSWORD_CODE}?email=${encodeURIComponent(email)}`);
    } catch (caught) {
      setError(readApiMessage(caught, 'The reset code could not be sent.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Forgot password" subtitle="Enter the account email. If it exists, a reset code is sent.">
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" value={email} onChange={event => setEmail(event.target.value)} required />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={busy || !email}>
          Send
        </button>
      </form>
      <p className="return-link">
        <Link to={ROUTE_PATHS.SIGN_IN}>{RETURN_TO_SIGN_IN}</Link>
      </p>
    </AuthLayout>
  );
};

export default ForgotPassword;
