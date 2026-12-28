import { FormEvent, useCallback, useEffect, useState } from 'react';
import { assignRepair, deleteRepair, getRepairs, updateRepairStatus } from '../../api/repairApi';
import { ROLE_NAMES } from '../../constants/roles';
import { useAppSelector } from '../../redux/hooks';
import AppIcon from '../../components/icons/AppIcon';
import FeedbackModal from '../../components/feedback-modal/FeedbackModal';
import {
  REPAIR_ASSIGNABLE_STATUSES,
  REPAIR_STATUS_ASSIGNED,
  REPAIR_STATUS_COMPLETED,
  REPAIR_STATUS_IN_PROGRESS,
  REPAIR_STATUS_SCHEDULED,
} from '../../constants/workflow';
import { Repair } from '../../types/workflow.interfaces';
import { readApiMessage } from '../../utils/apiError';
import { formatGateTime } from '../../utils/gateTime';

type Feedback =
  | { tone: 'success' | 'error'; title: string; message: string }
  | { tone: 'confirm'; title: string; message: string; repair: Repair };

const RepairsPage = (): JSX.Element => {
  const role = useAppSelector(state => state.user.profile?.roleName) ?? '';
  const isOwner = role === ROLE_NAMES.OWNER;
  const [repairs, setRepairs] = useState<Repair[]>([]);
  const [selectedId, setSelectedId] = useState(0);
  const [workerName, setWorkerName] = useState('');
  const [phone, setPhone] = useState('');
  const [scheduledAt, setScheduledAt] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const response = await getRepairs();
      setRepairs(response.data);
      setError('');
    } catch (caught) {
      setError(readApiMessage(caught, 'Repairs could not be loaded.'));
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const runAction = async (action: () => Promise<{ data: { message?: string } }>, fallback: string) => {
    setBusy(true);
    try {
      const { data } = await action();
      setFeedback({ tone: 'success', title: 'Saved', message: data.message || 'The repair was updated.' });
      await load();
    } catch (caught) {
      setFeedback({ tone: 'error', title: 'Could not save', message: readApiMessage(caught, fallback) });
    } finally {
      setBusy(false);
    }
  };

  const assign = (event: FormEvent) => {
    event.preventDefault();
    void runAction(() => assignRepair(selectedId, workerName, phone, scheduledAt), 'The repair could not be assigned.');
  };

  const confirmDeleteRepair = () => {
    if (feedback?.tone !== 'confirm') return;
    const { repair } = feedback;
    setFeedback(null);
    void runAction(() => deleteRepair(repair.id), 'The repair could not be deleted.');
  };

  return (
    <section className="occupancy-page">
      <header className="occupancy-heading">
        <span className="hero-icon"><AppIcon name="complaints" size={25} /></span>
        <div>
          <p className="eyebrow">MAINTENANCE</p>
          <h1>Repairs</h1>
          <p className="subheader">{isOwner ? 'Read every repair. Only the owner can delete a repair.' : 'Assign the repair worker, flat, and time. Status moves one step at a time.'}</p>
        </div>
      </header>
      {error && <p className="error" role="alert">{error}</p>}
      {!isOwner && <section className="card occupancy-application">
        <form className="occupancy-direct-form" onSubmit={assign}>
          <label>Repair
            <select value={selectedId} onChange={event => setSelectedId(Number(event.target.value))}>
              <option value={0}>Choose a repair</option>
              {repairs.filter(item => (REPAIR_ASSIGNABLE_STATUSES as readonly string[]).includes(item.status)).map(item => <option key={item.id} value={item.id}>{item.complaintNumber || item.flatNumber} · {item.flatNumber} · {item.status}</option>)}
            </select>
          </label>
          <label>Worker name<input value={workerName} onChange={event => setWorkerName(event.target.value)} /></label>
          <label>Phone<input value={phone} onChange={event => setPhone(event.target.value)} /></label>
          <label>Scheduled time<input value={scheduledAt} onChange={event => setScheduledAt(event.target.value)} placeholder="2026-04-01T11:00:00" /></label>
          <button type="submit" disabled={busy || selectedId === 0}>Assign worker</button>
        </form>
      </section>}
      <section className="card occupancy-list">
        {repairs.length === 0 ? <p className="empty-state">No repairs yet.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Repairs">
              <thead><tr><th>Complaint</th><th>Flat</th><th>Category</th><th>Worker</th><th>Scheduled</th><th>Status</th><th> </th></tr></thead>
              <tbody>{repairs.map(item => <tr key={item.id}>
                <td>{item.complaintNumber || '—'}</td>
                <td>{item.flatNumber}</td>
                <td>{item.category}</td>
                <td>{item.workerName || '—'}</td>
                <td>{item.scheduledAt ? formatGateTime(item.scheduledAt) : '—'}</td>
                <td>{item.status}</td>
                <td>
                  {!isOwner && item.status === REPAIR_STATUS_ASSIGNED && <button type="button" disabled={busy} onClick={() => void runAction(() => updateRepairStatus(item.id, REPAIR_STATUS_SCHEDULED), 'Status could not be updated.')}>Schedule</button>}
                  {!isOwner && item.status === REPAIR_STATUS_SCHEDULED && <button type="button" disabled={busy} onClick={() => void runAction(() => updateRepairStatus(item.id, REPAIR_STATUS_IN_PROGRESS), 'Status could not be updated.')}>Start</button>}
                  {!isOwner && item.status === REPAIR_STATUS_IN_PROGRESS && <button type="button" disabled={busy} onClick={() => void runAction(() => updateRepairStatus(item.id, REPAIR_STATUS_COMPLETED), 'Status could not be updated.')}>Complete</button>}
                  {isOwner && <button type="button" className="secondary" disabled={busy} onClick={() => setFeedback({ tone: 'confirm', title: 'Delete this repair?', message: `Repair for ${item.flatNumber}${item.complaintNumber ? ` · ${item.complaintNumber}` : ''} will be deleted.`, repair: item })}>Delete</button>}
                </td>
              </tr>)}</tbody>
            </table>
          </div>}
      </section>
      {feedback && <FeedbackModal title={feedback.title} message={feedback.message} tone={feedback.tone} onClose={() => setFeedback(null)}>
        {feedback.tone === 'confirm' && <>
          <button type="button" className="secondary" disabled={busy} onClick={() => setFeedback(null)}>Cancel</button>
          <button type="button" className="danger-button" disabled={busy} onClick={() => confirmDeleteRepair()}>Delete repair</button>
        </>}
      </FeedbackModal>}
    </section>
  );
};

export default RepairsPage;
