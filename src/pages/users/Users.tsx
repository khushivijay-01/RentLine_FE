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
    } catch (caught) {
      setError(readApiMessage(caught, fallback));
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
    <section className="card">
      <h1>Users</h1>
      <p className="subheader">{roleSummary(role)}</p>
      <UserTable users={users} />
      <InviteUserForm actorRole={role} onSubmit={sendInvite} />
      <ChangeRoleForm actorRole={role} onSubmit={changeUserRole} />
      {role === ROLE_NAMES.OWNER && <DeleteUserForm onSubmit={deleteAccount} />}
      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}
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
