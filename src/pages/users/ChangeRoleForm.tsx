import React, { useState } from 'react';
import { ROLE_NAMES, assignableRoles } from '../../constants/roles';
import AppIcon from '../../components/icons/AppIcon';

type ChangeRoleFormProps = {
  actorRole: string;
  onSubmit: (email: string, role: string) => Promise<boolean>;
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
    <form className="user-management-form" onSubmit={handleSubmit}>
      <div className="form-section-heading">
        <span className="section-icon"><AppIcon name="roles" /></span>
        <div><h2>Change a user role</h2><p className="subheader">Update access by email address.</p></div>
      </div>
      <label>
        <span className="field-label"><AppIcon name="profile" />Email</span>
        <input type="email" value={email} onChange={event => setEmail(event.target.value)} required />
      </label>
      <label>
        <span className="field-label"><AppIcon name="roles" />Role</span>
        <select value={nextRole} onChange={event => setNextRole(event.target.value)}>
          {roleChoices.map(role => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </label>
      <button type="submit"><AppIcon name="settings" size={18} />Change role</button>
    </form>
  );
};

export default ChangeRoleForm;
