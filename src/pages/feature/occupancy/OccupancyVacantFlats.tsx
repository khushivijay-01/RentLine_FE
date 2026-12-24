import AppIcon from '../../../components/icons/AppIcon';
import { VacantFlat } from '../../../types/occupancy.interfaces';

type OccupancyVacantFlatsProps = {
  flats: VacantFlat[];
  loading: boolean;
};

const OccupancyVacantFlats = ({ flats, loading }: OccupancyVacantFlatsProps): JSX.Element => {
  return (
    <section className="card occupancy-list">
      <div className="dashboard-section-heading">
        <span className="section-icon"><AppIcon name="flat" /></span>
        <div>
          <h2>Available flats</h2>
          <p className="subheader">{flats.length} vacant {flats.length === 1 ? 'flat' : 'flats'}. Amounts stay hidden.</p>
        </div>
      </div>
      {loading ? <p className="page-status">Loading vacant flats…</p> : flats.length === 0
        ? <p className="empty-state">No flats are vacant right now.</p>
        : <div className="table-scroll">
          <table className="users-table" aria-label="Available flats">
            <thead><tr><th>Flat</th><th>Floor</th><th>Status</th></tr></thead>
            <tbody>{flats.map(flat => <tr key={flat.number}>
              <td><strong>{flat.number}</strong></td>
              <td>{flat.floor}</td>
              <td>Vacant</td>
            </tr>)}</tbody>
          </table>
        </div>}
    </section>
  );
};

export default OccupancyVacantFlats;
