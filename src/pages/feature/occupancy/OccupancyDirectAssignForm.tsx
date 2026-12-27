import { FormEvent, useState } from 'react';
import AppIcon from '../../../components/icons/AppIcon';
import { OCCUPANCY_NOTE_MAX_LENGTH } from '../../../constants/occupancy';
import { AvailableFlat } from '../../../types/occupancy.interfaces';
import { localToday } from '../../../utils/localDate';

export type DirectAssignmentForm = {
  flatId: number;
  tenantEmail: string;
  moveInDate: string;
  reason: string;
};

type OccupancyDirectAssignFormProps = {
  availableFlats: AvailableFlat[];
  assignment: DirectAssignmentForm;
  busy: boolean;
  onChange: (assignment: DirectAssignmentForm) => void;
  onSubmit: (event: FormEvent) => void;
};

const OccupancyDirectAssignForm = ({
  availableFlats,
  assignment,
  busy,
  onChange,
  onSubmit,
}: OccupancyDirectAssignFormProps): JSX.Element => {
  const [flatError, setFlatError] = useState('');

  const handleSubmit = (event: FormEvent) => {
    if (!assignment.flatId) {
      event.preventDefault();
      setFlatError('Select a vacant flat before assigning a tenant.');
      return;
    }

    setFlatError('');
    onSubmit(event);
  };

  return (
    <section className="card occupancy-direct-assign">
      <div className="dashboard-section-heading">
        <span className="section-icon"><AppIcon name="flat" /></span>
        <div>
          <h2>Directly assign a tenant</h2>
          <p className="subheader">Owner exception: this skips the manual identity check, and the reason is recorded.</p>
        </div>
      </div>
      <form className="occupancy-direct-form" onSubmit={handleSubmit}>
        <label>Available flat
          <select
            required
            value={assignment.flatId || ''}
            aria-invalid={Boolean(flatError)}
            onChange={event => {
              setFlatError('');
              onChange({ ...assignment, flatId: Number(event.target.value) });
            }}
          >
            <option value="" disabled>Select a vacant flat</option>
            {availableFlats.map(flat => <option key={flat.id} value={flat.id}>{flat.number} · Floor {flat.floor}</option>)}
          </select>
          {flatError && <span className="field-error" role="alert">{flatError}</span>}
        </label>
        <label>Verified tenant account email
          <input
            type="email"
            required
            value={assignment.tenantEmail}
            onChange={event => onChange({ ...assignment, tenantEmail: event.target.value })}
          />
        </label>
        <label>Move-in date
          <input
            type="date"
            required
            max={localToday()}
            value={assignment.moveInDate}
            onChange={event => onChange({ ...assignment, moveInDate: event.target.value })}
          />
        </label>
        <label className="occupancy-wide-field">Reason for bypassing identity check
          <textarea
            required
            maxLength={OCCUPANCY_NOTE_MAX_LENGTH}
            value={assignment.reason}
            onChange={event => onChange({ ...assignment, reason: event.target.value })}
          />
        </label>
        <button type="submit" disabled={busy || availableFlats.length === 0}>
          <AppIcon name="add" size={18} />Assign tenant
        </button>
      </form>
    </section>
  );
};

export default OccupancyDirectAssignForm;
