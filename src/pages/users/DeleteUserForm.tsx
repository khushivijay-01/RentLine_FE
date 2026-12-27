import React, { useState } from 'react';
import AppIcon from '../../components/icons/AppIcon';

type DeleteUserFormProps = {
  onSubmit: (emailOrId: string) => Promise<boolean>;
};

const DeleteUserForm = ({ onSubmit }: DeleteUserFormProps): JSX.Element => {
  const [emailOrId, setEmailOrId] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const saved = await onSubmit(emailOrId);
    if (saved) {
      setEmailOrId('');
    }
  };

  return (
    <form className="user-management-form" onSubmit={handleSubmit}>
      <div className="form-section-heading">
        <span className="section-icon"><AppIcon name="users" /></span>
        <div><h2>Remove an account</h2><p className="subheader">Delete a user account by email or user ID.</p></div>
      </div>
      <label>
        <span className="field-label"><AppIcon name="profile" />Email or user ID</span>
        <input value={emailOrId} onChange={event => setEmailOrId(event.target.value)} required />
      </label>
      <button type="submit" className="secondary">
        <AppIcon name="users" size={18} />Delete account
      </button>
    </form>
  );
};

export default DeleteUserForm;
