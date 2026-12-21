import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { setNewPassword } from '../../api/authApi';
import { PASSWORD_RULE } from '../../constants/common';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { signOutUser } from '../../services/auth.service';
import { readApiMessage } from '../../utils/apiError';

const ChangePassword = (): JSX.Element => {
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
      setError(readApiMessage(caught, 'The password could not be updated.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="card">
      <h1>Change password</h1>
      <p className="subheader">{PASSWORD_RULE}</p>
      <form onSubmit={handleSubmit}>
        <label>
          New password
          <input type="password" value={password} onChange={event => setPassword(event.target.value)} required />
        </label>
        <label>
          Confirm password
          <input type="password" value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} required />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={busy || !password}>
          Update password
        </button>
      </form>
      <p className="return-link">
        <Link to={ROUTE_PATHS.APP_SETTINGS}>Back to settings</Link>
      </p>
    </section>
  );
};

export default ChangePassword;
