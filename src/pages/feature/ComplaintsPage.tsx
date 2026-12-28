import { FormEvent, useCallback, useEffect, useState } from 'react';
import { changeComplaintStatus, getComplaints, submitComplaint } from '../../api/complaintApi';
import { confirmRepair, disputeRepair, getRepairs } from '../../api/repairApi';
import AppIcon from '../../components/icons/AppIcon';
import FeedbackModal from '../../components/feedback-modal/FeedbackModal';
import { COMPLAINT_CATEGORIES, COMPLAINT_STATUS_CLOSED, COMPLAINT_STATUS_IN_PROGRESS, COMPLAINT_STATUS_OPEN, REPAIR_STATUS_COMPLETED, REPAIR_STATUS_CONFIRMED } from '../../constants/workflow';
import { ROLE_NAMES } from '../../constants/roles';
import { useAppSelector } from '../../redux/hooks';
import { Complaint, Repair } from '../../types/workflow.interfaces';
import { readApiMessage } from '../../utils/apiError';
import { formatGateTime } from '../../utils/gateTime';

type Feedback = { tone: 'success' | 'error'; title: string; message: string };

const waitsForTenantConfirm = (item: Complaint) =>
  !item.linkedComplaintId && Boolean(item.repairStatus) && item.repairStatus !== REPAIR_STATUS_CONFIRMED;

const ComplaintsPage = (): JSX.Element => {
  const role = useAppSelector(state => state.user.profile?.roleName) ?? '';
  const isTenant = role === ROLE_NAMES.TENANT;
  const isOwner = role === ROLE_NAMES.OWNER;
  const isManager = role === ROLE_NAMES.MANAGER;
  const isGuard = role === ROLE_NAMES.GUARD;
  const canClose = isOwner || isManager;
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [repairs, setRepairs] = useState<Repair[]>([]);
  const [category, setCategory] = useState<string>(COMPLAINT_CATEGORIES[0]);
  const [description, setDescription] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const complaintResponse = await getComplaints();
      setComplaints(complaintResponse.data);
      if (isTenant) {
        const repairResponse = await getRepairs();
        setRepairs(repairResponse.data);
      }
      setError('');
    } catch (caught) {
      setError(readApiMessage(caught, 'Complaints could not be loaded.'));
    }
  }, [isTenant]);

  useEffect(() => { void load(); }, [load]);

  const runAction = async (action: () => Promise<{ data: { message?: string } }>, fallback: string) => {
    setBusy(true);
    try {
      const { data } = await action();
      setFeedback({ tone: 'success', title: 'Saved', message: data.message || 'The complaint was updated.' });
      await load();
    } catch (caught) {
      setFeedback({ tone: 'error', title: 'Could not save', message: readApiMessage(caught, fallback) });
    } finally {
      setBusy(false);
    }
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!description.trim()) {
      setFeedback({ tone: 'error', title: 'Could not save', message: 'Enter a complaint description.' });
      return;
    }
    setBusy(true);
    try {
      const { data } = await submitComplaint(category, description.trim());
      setFeedback({ tone: 'success', title: 'Saved', message: data.message || 'The complaint was submitted.' });
      setDescription('');
      await load();
    } catch (caught) {
      setFeedback({ tone: 'error', title: 'Could not save', message: readApiMessage(caught, 'The complaint could not be submitted.') });
    } finally {
      setBusy(false);
    }
  };

  const summary = isTenant
    ? 'Submit a complaint for your occupied flat.'
    : isGuard
      ? 'Read every complaint. You cannot change a complaint. Complaint email never includes an amount.'
      : isOwner
        ? 'Read every complaint and close it. Complaint email never includes an amount.'
        : isManager
          ? 'Read every complaint, start an open complaint, and close it after the tenant confirms a repair. Complaint email never includes an amount.'
          : 'Read every complaint. Complaint email never includes an amount.';

  return (
    <section className="occupancy-page">
      <header className="occupancy-heading">
        <span className="hero-icon"><AppIcon name="complaints" size={25} /></span>
        <div>
          <p className="eyebrow">BUILDING NOTICES</p>
          <h1>Complaints</h1>
          <p className="subheader">{summary}</p>
        </div>
      </header>
      {error && <p className="error" role="alert">{error}</p>}
      {isTenant && <section className="card occupancy-application">
        <form className="occupancy-direct-form" onSubmit={event => void submit(event)}>
          <label>Category
            <select value={category} onChange={event => setCategory(event.target.value)}>
              {COMPLAINT_CATEGORIES.map(item => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="occupancy-wide-field">Description
            <textarea value={description} onChange={event => setDescription(event.target.value)} />
          </label>
          <button type="submit" disabled={busy}>Submit complaint</button>
        </form>
      </section>}
      <section className="card occupancy-list">
        {complaints.length === 0 ? <p className="empty-state">No complaints yet.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Complaints">
              <thead><tr><th>Complaint</th><th>Flat</th><th>Tenant</th><th>Category</th><th>Submitted</th><th>Status</th><th>Repair</th><th>Updated</th><th>Description</th>{canClose && <th> </th>}</tr></thead>
              <tbody>{complaints.map(item => <tr key={item.id}>
                <td>{item.complaintNumber}</td>
                <td>{item.flatNumber}</td>
                <td>{item.tenantName}</td>
                <td>{item.category}</td>
                <td>{item.submittedAt ? new Date(item.submittedAt).toLocaleString() : '—'}</td>
                <td>{item.status}</td>
                <td>{item.repairStatus || '—'}</td>
                <td>{item.modifiedAt ? new Date(item.modifiedAt).toLocaleString() : '—'}</td>
                <td>{item.description}</td>
                {canClose && <td>
                  {item.status !== COMPLAINT_STATUS_CLOSED && <>
                    {isManager && item.status === COMPLAINT_STATUS_OPEN && <button type="button" className="secondary" disabled={busy} onClick={() => void runAction(() => changeComplaintStatus(item.id, COMPLAINT_STATUS_IN_PROGRESS), 'The complaint could not be updated.')}>Start</button>}
                    {isManager && item.status === COMPLAINT_STATUS_OPEN && ' '}
                    <button type="button" disabled={busy || waitsForTenantConfirm(item)} title={waitsForTenantConfirm(item) ? 'Close after the tenant confirms the repair.' : undefined} onClick={() => void runAction(() => changeComplaintStatus(item.id, COMPLAINT_STATUS_CLOSED), 'The complaint could not be closed.')}>Close</button>
                  </>}
                </td>}
              </tr>)}</tbody>
            </table>
          </div>}
      </section>
      {isTenant && <section className="card occupancy-list">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="complaints" /></span>
          <div><h2>Repairs</h2><p className="subheader">See the repair status for your flat. Confirm or dispute only after the repair is completed.</p></div>
        </div>
        {repairs.length === 0 ? <p className="empty-state">No repairs yet.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Tenant repairs">
              <thead><tr><th>Complaint</th><th>Flat</th><th>Status</th><th>Worker</th><th>Scheduled</th><th> </th></tr></thead>
              <tbody>{repairs.map(item => <tr key={item.id}>
                <td>{item.complaintNumber || '—'}</td>
                <td>{item.flatNumber}</td>
                <td>{item.status}</td>
                <td>{item.workerName || '—'}</td>
                <td>{item.scheduledAt ? formatGateTime(item.scheduledAt) : '—'}</td>
                <td>
                  {item.status === REPAIR_STATUS_COMPLETED ? <>
                    <button type="button" disabled={busy} onClick={() => void runAction(() => confirmRepair(item.id), 'The repair could not be confirmed.')}>Confirm</button>
                    {' '}
                    <button type="button" className="secondary" disabled={busy} onClick={() => void runAction(() => disputeRepair(item.id), 'The repair could not be disputed.')}>Dispute</button>
                  </> : item.status === REPAIR_STATUS_CONFIRMED ? 'Confirmed' : 'Waiting'}
                </td>
              </tr>)}</tbody>
            </table>
          </div>}
      </section>}
      {feedback && <FeedbackModal title={feedback.title} message={feedback.message} tone={feedback.tone} onClose={() => setFeedback(null)} />}
    </section>
  );
};

export default ComplaintsPage;
