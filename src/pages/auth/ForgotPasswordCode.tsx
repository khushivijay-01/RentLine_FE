import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import AuthLayout from '../../components/auth-layout/AuthLayout';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { RETURN_TO_SIGN_IN } from '../../constants/common';
import { transientAuth } from '../../api/authApi';
import { persistLogin } from '../../services/auth.service';
import { setPasswordSetup } from '../../utils/localStorageHandler';
import { readApiMessage } from '../../utils/apiError';

const ForgotPasswordCode = (): JSX.Element => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') ?? '';
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { data } = await transientAuth(email, code);
      persistLogin(data, email, false);
      setPasswordSetup('reset');
      navigate(ROUTE_PATHS.RESET_PASSWORD);
    } catch (caught) {
      setError(readApiMessage(caught, 'The reset code is invalid or expired.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Confirm code" subtitle={`Enter the reset code sent to ${email || 'your email'}.`}>
      <form onSubmit={handleSubmit}>
        <label>
          Code
          <input value={code} onChange={event => setCode(event.target.value)} required />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={busy || !code}>
          Continue
        </button>
      </form>
      <p className="return-link">
        Did not get a code? <Link to={ROUTE_PATHS.SIGN_IN}>{RETURN_TO_SIGN_IN}</Link>
      </p>
    </AuthLayout>
  );
};

export default ForgotPasswordCode;
