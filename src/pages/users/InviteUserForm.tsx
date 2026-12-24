import React, { useState } from 'react';
import { ROLE_NAMES, assignableRoles } from '../../constants/roles';
import { PHONE_DIGIT_COUNT } from '../../constants/common';
import AppIcon from '../../components/icons/AppIcon';

type InviteUserFormProps = {
  actorRole: string;
  onSubmit: (invite: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: string;
  }) => Promise<void>;
};

const InviteUserForm = ({ actorRole, onSubmit }: InviteUserFormProps): JSX.Element => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<string>(ROLE_NAMES.TENANT);
  const roleChoices = assignableRoles(actorRole);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await onSubmit({ firstName, lastName, email, phone, role });
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
  };

  return (
    <form className="invite-user-form" onSubmit={handleSubmit}>
      <div className="form-section-heading">
        <span className="section-icon"><AppIcon name="users" /></span>
        <div><h2>Invite a user</h2><p className="subheader">Add a new user and assign their role.</p></div>
      </div>
      <label>
        <span className="field-label"><AppIcon name="profile" />First name</span>
        <input value={firstName} onChange={event => setFirstName(event.target.value)} required />
      </label>
      <label>
        <span className="field-label"><AppIcon name="profile" />Last name</span>
        <input value={lastName} onChange={event => setLastName(event.target.value)} required />
      </label>
      <label>
        <span className="field-label"><AppIcon name="profile" />Email</span>
        <input type="email" value={email} onChange={event => setEmail(event.target.value)} required />
      </label>
      <label>
        <span className="field-label"><AppIcon name="number" />Phone</span>
        <input value={phone} onChange={event => setPhone(event.target.value)} required maxLength={PHONE_DIGIT_COUNT} />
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
