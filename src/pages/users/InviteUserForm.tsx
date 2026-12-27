import React, { useState } from 'react';
import { ROLE_NAMES, assignableRoles } from '../../constants/roles';
import { PHONE_DIGIT_COUNT } from '../../constants/common';
import AppIcon from '../../components/icons/AppIcon';
import { emailError, phoneError } from '../../utils/passwordValidation';

type InviteUserFormProps = {
  actorRole: string;
  onSubmit: (invite: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: string;
  }) => Promise<boolean>;
};

const InviteUserForm = ({ actorRole, onSubmit }: InviteUserFormProps): JSX.Element => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<string>(ROLE_NAMES.TENANT);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const roleChoices = assignableRoles(actorRole);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const errors: Record<string, string> = {};
    if (!firstName.trim()) errors.firstName = 'First name is required.';
    if (!lastName.trim()) errors.lastName = 'Last name is required.';
    const nextEmailError = emailError(email);
    if (nextEmailError) errors.email = nextEmailError;
    const nextPhoneError = phoneError(phone);
    if (nextPhoneError) errors.phone = nextPhoneError;
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      return;
    }

    const saved = await onSubmit({ firstName, lastName, email, phone, role });
    if (!saved) {
      return;
    }

    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setFieldErrors({});
  };

  return (
    <form className="invite-user-form" onSubmit={handleSubmit}>
      <div className="form-section-heading">
        <span className="section-icon"><AppIcon name="users" /></span>
        <div><h2>Invite a user</h2><p className="subheader">Add a new user and assign their role.</p></div>
      </div>
      <label>
        <span className="field-label"><AppIcon name="profile" />First name</span>
        <input value={firstName} onChange={event => { setFirstName(event.target.value); setFieldErrors({}); }} required aria-invalid={!!fieldErrors.firstName} />
        {fieldErrors.firstName && <span className="field-error">{fieldErrors.firstName}</span>}
      </label>
      <label>
        <span className="field-label"><AppIcon name="profile" />Last name</span>
        <input value={lastName} onChange={event => { setLastName(event.target.value); setFieldErrors({}); }} required aria-invalid={!!fieldErrors.lastName} />
        {fieldErrors.lastName && <span className="field-error">{fieldErrors.lastName}</span>}
      </label>
      <label>
        <span className="field-label"><AppIcon name="profile" />Email</span>
        <input type="email" value={email} onChange={event => { setEmail(event.target.value); setFieldErrors({}); }} required aria-invalid={!!fieldErrors.email} />
        {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
      </label>
      <label>
        <span className="field-label"><AppIcon name="number" />Phone</span>
        <input value={phone} onChange={event => { setPhone(event.target.value); setFieldErrors({}); }} required maxLength={PHONE_DIGIT_COUNT} aria-invalid={!!fieldErrors.phone} />
        {fieldErrors.phone && <span className="field-error">{fieldErrors.phone}</span>}
      </label>
      <label>
        <span className="field-label"><AppIcon name="roles" />Role</span>
        <select value={role} onChange={event => setRole(event.target.value)}>
          {roleChoices.map(nextRole => (
            <option key={nextRole} value={nextRole}>
              {nextRole}
            </option>
          ))}
        </select>
      </label>
      <button type="submit"><AppIcon name="add" size={18} />Send invite</button>
    </form>
  );
};

export default InviteUserForm;
