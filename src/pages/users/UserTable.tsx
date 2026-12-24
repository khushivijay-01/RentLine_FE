import { UserView } from '../../types/auth.interfaces';

type UserTableProps = {
  users: UserView[];
};

const UserTable = ({ users }: UserTableProps): JSX.Element => {
  return (
    <>
      <div className="table-scroll">
        <table className="users-table" aria-label="Users">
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
            {users.map(user => {
              const initials = `${user.firstName[0] ?? ''}${user.lastName[0] ?? ''}`;
              return <tr key={user.id}>
                <td><span className="user-name-cell"><span className="user-avatar" aria-hidden="true">{initials}</span><strong>{user.firstName} {user.lastName}</strong></span></td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td><span className="role-badge" data-role={user.roleName}>{user.roleName}</span></td>
                <td><span className={`verified-status ${user.verified ? 'is-verified' : 'is-unverified'}`}><span aria-hidden="true">{user.verified ? '✓' : '!'}</span>{user.verified ? 'Yes' : 'Pending'}</span></td>
              </tr>;
            })}
          </tbody>
        </table>
      </div>
      <div className="user-table-footer">Showing {users.length} {users.length === 1 ? 'user' : 'users'}</div>
    </>
  );
};

export default UserTable;
