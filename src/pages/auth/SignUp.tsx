import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/auth-layout/AuthLayout';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { PASSWORD_RULE, PHONE_DIGIT_COUNT } from '../../constants/common';
import { signUp } from '../../api/authApi';
import { readApiMessage } from '../../utils/apiError';

const SignUp = (): JSX.Element => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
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
      await signUp({ firstName, lastName, email, phone, password });
      navigate(`${ROUTE_PATHS.VERIFICATION_TOKEN}?email=${encodeURIComponent(email)}`);
    } catch (caught) {
      setError(readApiMessage(caught, 'The account could not be created.'));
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
          <input value={firstName} onChange={event => setFirstName(event.target.value)} required />
        </label>
        <label>
          Last name
          <input value={lastName} onChange={event => setLastName(event.target.value)} required />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={event => setEmail(event.target.value)} required />
        </label>
        <label>
          Phone
          <input value={phone} onChange={event => setPhone(event.target.value)} required maxLength={PHONE_DIGIT_COUNT} />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={event => setPassword(event.target.value)} required />
        </label>
        <p className="hint">{PASSWORD_RULE}</p>
        <label>
          Confirm password
          <input type="password" value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} required />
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
