import { useEffect, useState } from 'react';
import { getRoles } from '../../api/userApi';
import { RoleView } from '../../types/auth.interfaces';
import { readApiMessage } from '../../utils/apiError';

const Roles = (): JSX.Element => {
  const [roles, setRoles] = useState<RoleView[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getRoles()
      .then(({ data }) => setRoles(data))
      .catch(caught => setError(readApiMessage(caught, 'Roles could not be loaded.')));
  }, []);

  return (
    <section className="card">
      <h1>Roles</h1>
      <p className="subheader">Roles stay fixed: 1 Owner, 2 Manager, 3 Tenant, 4 Guard.</p>
      {error && <p className="error">{error}</p>}
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          {roles.map(role => (
            <tr key={role.id}>
              <td>{role.id}</td>
              <td>{role.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default Roles;
