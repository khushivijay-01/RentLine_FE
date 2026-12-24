import { FormEvent } from 'react';
import AppIcon from '../../components/icons/AppIcon';
import { BuildingStaffView } from '../../types/building.interfaces';

type BuildingStaffPanelProps = {
  staff: BuildingStaffView[];
  staffEmail: string;
  busy: boolean;
  onEmailChange: (email: string) => void;
  onAssign: (event: FormEvent) => void;
  onRemove: (staff: BuildingStaffView) => void;
};

const BuildingStaffPanel = ({
  staff,
  staffEmail,
  busy,
  onEmailChange,
  onAssign,
  onRemove,
}: BuildingStaffPanelProps): JSX.Element => {
  return (
    <section className="card building-staff">
      <div className="dashboard-section-heading">
        <span className="section-icon"><AppIcon name="users" /></span>
        <div><h2>Building staff</h2><p className="subheader">Assign verified manager or guard accounts to this building.</p></div>
      </div>
      <form className="building-staff-form" onSubmit={onAssign}>
        <label htmlFor="building-staff-email">Staff account email</label>
        <div className="building-staff-input-row">
          <input id="building-staff-email" type="email" required value={staffEmail} onChange={event => onEmailChange(event.target.value)} placeholder="manager@example.com" />
          <button type="submit" disabled={busy || !staffEmail.trim()}><AppIcon name="add" size={18} />Assign</button>
        </div>
        <p className="hint">The account must be verified and have the Manager or Guard role. Invite or update accounts from Users first.</p>
      </form>
      {staff.length === 0 ? <p className="building-staff-empty">No managers or guards are assigned yet.</p> :
        <div className="table-scroll">
          <table className="users-table" aria-label="Building staff">
            <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Access</th></tr></thead>
            <tbody>{staff.map(person => <tr key={person.userId}>
              <td><span className="user-name-cell"><span className="user-avatar" aria-hidden="true">{person.firstName[0] ?? ''}{person.lastName[0] ?? ''}</span><strong>{person.firstName} {person.lastName}</strong></span></td>
              <td>{person.email}</td><td>{person.phone}</td>
              <td><span className="role-badge" data-role={person.roleName}>{person.roleName}</span></td>
              <td><button type="button" className="danger-button" disabled={busy} onClick={() => onRemove(person)}>Remove access</button></td>
            </tr>)}</tbody>
          </table>
        </div>}
    </section>
  );
};

export default BuildingStaffPanel;
