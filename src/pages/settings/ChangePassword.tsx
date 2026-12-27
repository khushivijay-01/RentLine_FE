import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { setNewPassword } from '../../api/authApi';
import { PASSWORD_RULE } from '../../constants/common';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { signOutUser } from '../../services/auth.service';
import { readApiMessage } from '../../utils/apiError';
import { validatePassword } from '../../utils/passwordValidation';

const ChangePassword = (): JSX.Element => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const errors = validatePassword(password, confirmPassword);
    if (!currentPassword) {
      errors.currentPassword = 'Current password is required.';
    }
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      setError('');
      return;
    }

    setBusy(true);
    setError('');
    setFieldErrors({});
    try {
      await setNewPassword(password, currentPassword);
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
          Current password
          <input
            type="password"
            value={currentPassword}
            onChange={event => { setCurrentPassword(event.target.value); setFieldErrors({}); }}
            required
            aria-invalid={!!fieldErrors.currentPassword}
          />
          {fieldErrors.currentPassword && <span className="field-error">{fieldErrors.currentPassword}</span>}
        </label>
        <label>
          New password
          <input
            type="password"
            value={password}
            onChange={event => { setPassword(event.target.value); setFieldErrors({}); }}
            required
            aria-invalid={!!fieldErrors.password}
          />
          {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
        </label>
        <label>
          Confirm password
          <input
            type="password"
            value={confirmPassword}
            onChange={event => { setConfirmPassword(event.target.value); setFieldErrors({}); }}
            required
            aria-invalid={!!fieldErrors.confirmPassword}
          />
          {fieldErrors.confirmPassword && <span className="field-error">{fieldErrors.confirmPassword}</span>}
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={busy || !currentPassword || !password}>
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
