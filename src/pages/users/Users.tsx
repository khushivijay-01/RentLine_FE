import { useEffect, useState } from 'react';
import { useAppSelector } from '../../redux/hooks';
import { changeRole, deleteUser, getUsers, inviteUser } from '../../api/userApi';
import { UserView } from '../../types/auth.interfaces';
import { ROLE_NAMES } from '../../constants/roles';
import { readApiMessage } from '../../utils/apiError';
import UserTable from './UserTable';
import ChangeRoleForm from './ChangeRoleForm';
import DeleteUserForm from './DeleteUserForm';
import InviteUserForm from './InviteUserForm';
import AppIcon from '../../components/icons/AppIcon';
import FeedbackModal from '../../components/feedback-modal/FeedbackModal';

const Users = (): JSX.Element => {
  const role = useAppSelector(state => state.user.profile?.roleName) ?? '';
  const [users, setUsers] = useState<UserView[]>([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadUsers = async () => {
    try {
      const { data } = await getUsers();
      setUsers(data);
    } catch (caught) {
      setError(readApiMessage(caught, 'Users could not be loaded.'));
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const runUserCommand = async (
    command: () => Promise<{ data: { message: string } }>,
    fallback: string,
  ) => {
    setError('');
    setMessage('');
    try {
      const { data } = await command();
      setMessage(data.message);
      await loadUsers();
      return true;
    } catch (caught) {
      setError(readApiMessage(caught, fallback));
      return false;
    }
  };

  const changeUserRole = (email: string, nextRole: string) => {
    return runUserCommand(() => changeRole(email, nextRole), 'The role could not be changed.');
  };

  const deleteAccount = (emailOrId: string) => {
    return runUserCommand(() => deleteUser(emailOrId), 'The account could not be deleted.');
  };

  const sendInvite = (invite: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: string;
  }) => {
    return runUserCommand(() => inviteUser(invite), 'The invitation could not be sent.');
  };

  return (
    <section className="users-page">
      <header className="users-page-heading">
        <div className="dashboard-section-heading">
          <span className="hero-icon"><AppIcon name="users" size={25} /></span>
          <div><p className="eyebrow">TEAM ACCESS</p><h1>Users</h1><p className="subheader">{roleSummary(role)}</p></div>
        </div>
        <a className="button" href="#invite-user"><AppIcon name="add" size={19} />Invite user</a>
      </header>
      {error && <FeedbackModal title="Action could not be completed" message={error} tone="error" onClose={() => setError('')} />}
      {!error && message && <FeedbackModal title="Action completed" message={message} onClose={() => setMessage('')} />}
      <section className="card users-directory">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="list" /></span>
          <div><h2>People with access</h2><p className="subheader">Review user details, account roles, and verification.</p></div>
        </div>
        <UserTable users={users} />
      </section>
      <section id="invite-user" className="card users-invite-card">
        <InviteUserForm actorRole={role} onSubmit={sendInvite} />
      </section>
      <div className="users-management-grid">
        <section className="card"><ChangeRoleForm actorRole={role} onSubmit={changeUserRole} /></section>
        {role === ROLE_NAMES.OWNER && <section className="card"><DeleteUserForm onSubmit={deleteAccount} /></section>}
      </div>
    </section>
  );
};

const roleSummary = (role: string) => {
  if (role === ROLE_NAMES.OWNER) {
    return 'Owner can change any role and delete a verified account.';
  }

  return 'Manager can change roles only for Guard and Tenant.';
};

export default Users;
