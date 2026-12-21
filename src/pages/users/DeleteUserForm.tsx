import React, { useState } from 'react';

type DeleteUserFormProps = {
  onSubmit: (emailOrId: string) => Promise<void>;
};

const DeleteUserForm = ({ onSubmit }: DeleteUserFormProps): JSX.Element => {
  const [emailOrId, setEmailOrId] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await onSubmit(emailOrId);
    setEmailOrId('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Delete by email or user id
        <input value={emailOrId} onChange={event => setEmailOrId(event.target.value)} required />
      </label>
      <button type="submit" className="secondary">
        Delete account
      </button>
    </form>
  );
};

export default DeleteUserForm;
