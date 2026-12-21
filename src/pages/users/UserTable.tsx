import { UserView } from '../../types/auth.interfaces';

type UserTableProps = {
  users: UserView[];
};

const UserTable = ({ users }: UserTableProps): JSX.Element => {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Role</th>
          <th>Verified</th>
        </tr>
      </thead>
      <tbody>
        {users.map(user => (
          <tr key={user.id}>
            <td>
              {user.firstName} {user.lastName}
            </td>
            <td>{user.email}</td>
            <td>{user.phone}</td>
            <td>{user.roleName}</td>
            <td>{user.verified ? 'Yes' : 'No'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserTable;
