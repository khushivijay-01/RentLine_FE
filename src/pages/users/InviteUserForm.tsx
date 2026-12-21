import React, { useState } from 'react';
import { ROLE_NAMES, assignableRoles } from '../../constants/roles';
import { PHONE_DIGIT_COUNT } from '../../constants/common';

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
    <form onSubmit={handleSubmit}>
      <h2>Invite a user</h2>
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
        Role
        <select value={role} onChange={event => setRole(event.target.value)}>
          {roleChoices.map(nextRole => (
            <option key={nextRole} value={nextRole}>
              {nextRole}
            </option>
          ))}
        </select>
      </label>
      <button type="submit">Send invite</button>
    </form>
  );
};

export default InviteUserForm;
