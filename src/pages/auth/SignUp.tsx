import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/auth-layout/AuthLayout';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { PASSWORD_RULE, PHONE_DIGIT_COUNT } from '../../constants/common';
import { signUp } from '../../api/authApi';
import { readApiMessage } from '../../utils/apiError';
import { signupErrorField, validateSignup } from '../../utils/passwordValidation';

const SignUp = (): JSX.Element => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const errors = validateSignup({ firstName, lastName, email, phone, password, confirmPassword });
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      setError('');
      return;
    }

    setBusy(true);
    setError('');
    setFieldErrors({});
    try {
      await signUp({ firstName, lastName, email, phone, password });
      navigate(`${ROUTE_PATHS.VERIFICATION_TOKEN}?email=${encodeURIComponent(email)}`);
    } catch (caught) {
      const message = readApiMessage(caught, 'The account could not be created.');
      const field = signupErrorField(message);
      if (field) setFieldErrors({ [field]: message });
      else setError(message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthLayout
      title="Create a RentLine account"
      subtitle="The first account becomes Owner. Later accounts become Tenant until a role is changed."
    >
      <form onSubmit={handleSubmit}>
        <label>
          First name
          <input value={firstName} onChange={event => { setFirstName(event.target.value); setFieldErrors({}); }} required aria-invalid={!!fieldErrors.firstName} />
          {fieldErrors.firstName && <span className="field-error">{fieldErrors.firstName}</span>}
        </label>
        <label>
          Last name
          <input value={lastName} onChange={event => { setLastName(event.target.value); setFieldErrors({}); }} required aria-invalid={!!fieldErrors.lastName} />
          {fieldErrors.lastName && <span className="field-error">{fieldErrors.lastName}</span>}
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={event => { setEmail(event.target.value); setFieldErrors({}); }} required aria-invalid={!!fieldErrors.email} />
          {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
        </label>
        <label>
          Phone
          <input type="tel" inputMode="numeric" value={phone} onChange={event => { setPhone(event.target.value); setFieldErrors({}); }} required maxLength={PHONE_DIGIT_COUNT} aria-invalid={!!fieldErrors.phone} />
          {fieldErrors.phone && <span className="field-error">{fieldErrors.phone}</span>}
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={event => { setPassword(event.target.value); setFieldErrors({}); }} required maxLength={64} aria-invalid={!!fieldErrors.password} />
          {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
        </label>
        <p className="hint">{PASSWORD_RULE}</p>
        <label>
          Confirm password
          <input type="password" value={confirmPassword} onChange={event => { setConfirmPassword(event.target.value); setFieldErrors({}); }} required aria-invalid={!!fieldErrors.confirmPassword} />
          {fieldErrors.confirmPassword && <span className="field-error">{fieldErrors.confirmPassword}</span>}
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={busy}>
          Sign up
        </button>
      </form>
      <p className="bottom-text">
        Already have an account? <Link to={ROUTE_PATHS.SIGN_IN}>Sign in</Link>
      </p>
    </AuthLayout>
  );
};

export default SignUp;
