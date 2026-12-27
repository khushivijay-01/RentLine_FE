import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import AuthLayout from '../../components/auth-layout/AuthLayout';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { RETURN_TO_SIGN_IN } from '../../constants/common';
import { acceptInvite } from '../../api/authApi';
import { persistLogin } from '../../services/auth.service';
import { setPasswordSetup } from '../../utils/localStorageHandler';
import { readApiMessage } from '../../utils/apiError';

const InvitationToken = (): JSX.Element => {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState(searchParams.get('email') ?? '');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { data } = await acceptInvite(email, code);
      persistLogin(data, email, false);
      setPasswordSetup('invite');
      navigate(ROUTE_PATHS.CREATE_PASSWORD);
    } catch (caught) {
      setError(readApiMessage(caught, 'The invitation code is invalid or expired.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Accept invitation" subtitle="Enter the invitation code from your email, then create a password.">
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input type="email" value={email} onChange={event => setEmail(event.target.value)} required />
        </label>
        <label>
          Invitation code
          <input value={code} onChange={event => setCode(event.target.value)} required />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={busy || !email || !code}>
          Continue
        </button>
      </form>
      <p className="return-link">
        <Link to={ROUTE_PATHS.SIGN_IN}>{RETURN_TO_SIGN_IN}</Link>
      </p>
    </AuthLayout>
  );
};

export default InvitationToken;
