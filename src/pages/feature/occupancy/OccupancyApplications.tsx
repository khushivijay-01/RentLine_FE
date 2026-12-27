import AppIcon from '../../../components/icons/AppIcon';
import { OccupancyApplication } from '../../../types/occupancy.interfaces';
import { identityStatusLabel } from '../../../utils/occupancyLabels';

type OccupancyApplicationsProps = {
  applications: OccupancyApplication[];
  pendingCount: number;
  isOwner: boolean;
  onView: (requestId: number) => void;
};

const OccupancyApplications = ({
  applications,
  pendingCount,
  isOwner,
  onView,
}: OccupancyApplicationsProps): JSX.Element => {
  return (
    <section className="occupancy-applications">
      <div className="dashboard-section-heading">
        <span className="section-icon"><AppIcon name="approvals" /></span>
        <div>
          <h2>{isOwner ? 'Applications for your decision' : 'Flat applications'}</h2>
          <p className="subheader">{pendingCount} pending application{pendingCount === 1 ? '' : 's'}.</p>
        </div>
      </div>
      {applications.length === 0 ? <p className="empty-state">No flat applications yet.</p> :
        <div className="table-scroll">
          <table className="users-table occupancy-applications-table" aria-label="Flat applications">
            <thead><tr><th>Applicant</th><th>Flat</th><th>Requested by</th><th>Submitted</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>{applications.map(item => <tr key={item.requestId}>
              <td><strong>{item.tenantName}</strong></td>
              <td>{item.flatNumber} · Floor {item.floor}</td>
              <td>{item.requestedByEmail}</td>
              <td>{new Date(item.createdAt).toLocaleDateString()}</td>
              <td>
                <div className="application-status-cell">
                  <span className={`request-status request-${item.status.toLowerCase()}`}>{item.status}</span>
                  <span className={`identity-status identity-${item.identityStatus.toLowerCase()}`}>{identityStatusLabel(item.identityStatus)}</span>
                </div>
              </td>
              <td><button type="button" className="secondary" onClick={() => onView(item.requestId)}>View details</button></td>
            </tr>)}</tbody>
          </table>
        </div>}
    </section>
  );
};

export default OccupancyApplications;
