import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { storeUserProfile } from '../../redux/reducers/userSlice';
import { getProfile, updateProfile } from '../../api/userApi';
import { PHONE_DIGIT_COUNT } from '../../constants/common';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { readApiMessage } from '../../utils/apiError';
import { phoneError } from '../../utils/passwordValidation';

const ProfileEdit = (): JSX.Element => {
  const profile = useAppSelector(state => state.user.profile);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState(profile?.firstName ?? '');
  const [lastName, setLastName] = useState(profile?.lastName ?? '');
  const [phone, setPhone] = useState(profile?.phone ?? '');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (profile) {
      setFirstName(profile.firstName);
      setLastName(profile.lastName);
      setPhone(profile.phone);
    }
  }, [profile]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const errors: Record<string, string> = {};
    if (!firstName.trim()) errors.firstName = 'First name is required.';
    if (!lastName.trim()) errors.lastName = 'Last name is required.';
    const nextPhoneError = phoneError(phone);
    if (nextPhoneError) errors.phone = nextPhoneError;
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      setError('');
      return;
    }

    setError('');
    setFieldErrors({});
    try {
      await updateProfile({ firstName, lastName, phone });
      const refreshed = await getProfile();
      dispatch(storeUserProfile(refreshed.data));
      navigate(ROUTE_PATHS.APP_PROFILE);
    } catch (caught) {
      setError(readApiMessage(caught, 'The profile could not be updated.'));
    }
  };

  return (
    <section className="card">
      <h1>Edit profile</h1>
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
          Phone
          <input value={phone} onChange={event => { setPhone(event.target.value); setFieldErrors({}); }} required maxLength={PHONE_DIGIT_COUNT} aria-invalid={!!fieldErrors.phone} />
          {fieldErrors.phone && <span className="field-error">{fieldErrors.phone}</span>}
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit">Save profile</button>
      </form>
      <p className="return-link">
        <Link to={ROUTE_PATHS.APP_PROFILE}>Back to profile</Link>
      </p>
    </section>
  );
};

export default ProfileEdit;
