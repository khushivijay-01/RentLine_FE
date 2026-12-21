import React, { useState } from 'react';
import { ROLE_NAMES, assignableRoles } from '../../constants/roles';

type ChangeRoleFormProps = {
  actorRole: string;
  onSubmit: (email: string, role: string) => Promise<void>;
};

const ChangeRoleForm = ({ actorRole, onSubmit }: ChangeRoleFormProps): JSX.Element => {
  const [email, setEmail] = useState('');
  const [nextRole, setNextRole] = useState<string>(ROLE_NAMES.TENANT);
  const roleChoices = assignableRoles(actorRole);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await onSubmit(email, nextRole);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Email
        <input type="email" value={email} onChange={event => setEmail(event.target.value)} required />
      </label>
      <label>
        Role
        <select value={nextRole} onChange={event => setNextRole(event.target.value)}>
          {roleChoices.map(role => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </label>
      <button type="submit">Change role</button>
    </form>
  );
};

export default ChangeRoleForm;
