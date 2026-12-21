import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/auth-layout/AuthLayout';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { PASSWORD_RULE } from '../../constants/common';
import { setNewPassword } from '../../api/authApi';
import { signOutUser } from '../../services/auth.service';
import { readApiMessage } from '../../utils/apiError';

const CreatePassword = (): JSX.Element => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      setError('Password and confirm password must match.');
      return;
    }

    setBusy(true);
    setError('');
    try {
      await setNewPassword(password);
      await signOutUser();
      navigate(ROUTE_PATHS.SIGN_IN);
    } catch (caught) {
      setError(readApiMessage(caught, 'The password could not be saved.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout title="Create password" subtitle={PASSWORD_RULE}>
      <form onSubmit={handleSubmit}>
        <label>
          New password
          <input type="password" value={password} onChange={event => setPassword(event.target.value)} required />
        </label>
        <label>
          Confirm password
          <input
            type="password"
            value={confirmPassword}
            onChange={event => setConfirmPassword(event.target.value)}
            required
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={busy || !password}>
          Create password
        </button>
      </form>
    </AuthLayout>
  );
};

export default CreatePassword;
