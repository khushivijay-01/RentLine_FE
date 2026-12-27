import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/auth-layout/AuthLayout';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { PASSWORD_RULE } from '../../constants/common';
import { setNewPassword } from '../../api/authApi';
import { signOutUser } from '../../services/auth.service';
import { readApiMessage } from '../../utils/apiError';
import { validatePassword } from '../../utils/passwordValidation';

const CreatePassword = (): JSX.Element => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const errors = validatePassword(password, confirmPassword);
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      setError('');
      return;
    }

    setBusy(true);
    setError('');
    setFieldErrors({});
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
        <button type="submit" disabled={busy || !password}>
          Create password
        </button>
      </form>
    </AuthLayout>
  );
};

export default CreatePassword;
