import AppIcon from '../../../components/icons/AppIcon';
import { CurrentOccupancy } from '../../../types/occupancy.interfaces';

type OccupancyResidentsProps = {
  residents: CurrentOccupancy[];
  loading: boolean;
  showDetails: boolean;
  showPhone: boolean;
};

const displayDate = (value?: string): string => {
  if (!value) return '—';
  return value.length === 10 ? new Date(`${value}T00:00:00`).toLocaleDateString() : new Date(value).toLocaleDateString();
};

const OccupancyResidents = ({ residents, loading, showDetails, showPhone }: OccupancyResidentsProps): JSX.Element => {
  return (
    <section className="card occupancy-list">
      <div className="dashboard-section-heading">
        <span className="section-icon"><AppIcon name="users" /></span>
        <div>
          <h2>Current residents</h2>
          <p className="subheader">{residents.length} occupied {residents.length === 1 ? 'flat' : 'flats'}.</p>
        </div>
      </div>
      {loading ? <p className="page-status">Loading occupancy…</p> : residents.length === 0
        ? <p className="empty-state">No current residents are assigned yet.</p>
        : <div className="table-scroll">
          <table className="users-table" aria-label="Current occupancy">
            <thead><tr>
              <th>Flat</th><th>Floor</th><th>Tenant</th>
              {showPhone && <th>Phone</th>}
              {showDetails && <><th>Contact</th><th>Move-in</th><th>Last payment</th><th>Last complaint</th></>}
            </tr></thead>
            <tbody>{residents.map(stay => <tr key={stay.flatNumber}>
              <td><strong>{stay.flatNumber}</strong></td><td>{stay.floor}</td><td>{stay.tenantName}</td>
              {showPhone && <td>{stay.tenantPhone || '—'}</td>}
              {showDetails && <>
                <td>{stay.tenantEmail || '—'}<small className="rent-grace-date">{stay.tenantPhone || '—'}</small></td>
                <td>{displayDate(stay.moveIn)}</td>
                <td>{displayDate(stay.lastPaymentDate)}</td>
                <td>{stay.lastComplaintCategory
                  ? <>{stay.lastComplaintCategory}<small className="rent-grace-date">{stay.lastComplaintStatus} · {displayDate(stay.lastComplaintAt)}</small></>
                  : '—'}</td>
              </>}
            </tr>)}</tbody>
          </table>
        </div>}
    </section>
  );
};

export default OccupancyResidents;
