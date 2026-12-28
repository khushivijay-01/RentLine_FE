import { useCallback, useEffect, useState } from 'react';
import { applyDeposit, getLedger } from '../../api/ledgerApi';
import { approveMoveOut, declineMoveOut, getOccupancy } from '../../api/occupancyApi';
import { Link } from 'react-router-dom';
import { OCCUPANCY_STATUS_PENDING } from '../../constants/occupancy';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { OccupancyApplication } from '../../types/occupancy.interfaces';
import AppIcon from '../../components/icons/AppIcon';
import FeedbackModal from '../../components/feedback-modal/FeedbackModal';
import { LEDGER_TYPE_DEPOSIT_APPLIED, LEDGER_TYPE_DEPOSIT_COLLECTED, MOVE_OUT_PENDING } from '../../constants/workflow';
import { MoveOutRequest } from '../../types/occupancy.interfaces';
import { StayAccount } from '../../types/workflow.interfaces';
import { readApiMessage } from '../../utils/apiError';
import { localToday } from '../../utils/localDate';
import { identityStatusLabel, stayDateLabel } from '../../utils/occupancyLabels';

type Feedback =
  | { tone: 'success' | 'error'; title: string; message: string }
  | { tone: 'confirm'; title: string; message: string; stay: StayAccount };

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });

const canApplyDeposit = (stay: StayAccount): boolean => {
  const lines = stay.lines ?? [];
  const collected = lines
    .filter(line => line.type === LEDGER_TYPE_DEPOSIT_COLLECTED)
    .reduce((sum, line) => sum + line.amount, 0);
  const alreadyApplied = lines.some(line => line.type === LEDGER_TYPE_DEPOSIT_APPLIED);
  return collected > 0 && !alreadyApplied;
};

const ApprovalsPage = (): JSX.Element => {
  const [requests, setRequests] = useState<MoveOutRequest[]>([]);
  const [applications, setApplications] = useState<OccupancyApplication[]>([]);
  const [closedStays, setClosedStays] = useState<StayAccount[]>([]);
  const [damage, setDamage] = useState<Record<number, number>>({});
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [reasons, setReasons] = useState<Record<number, string>>({});
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const [occupancy, ledger] = await Promise.all([getOccupancy(), getLedger()]);
      setRequests(occupancy.data.moveOutRequests ?? []);
      setApplications((occupancy.data.applications ?? []).filter(item => item.status === OCCUPANCY_STATUS_PENDING));
      setClosedStays(ledger.data.stays.filter(stay => !stay.isCurrent));
      setError('');
    } catch (caught) {
      setError(readApiMessage(caught, 'Approvals could not be loaded.'));
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const runAction = async (action: () => Promise<{ data: { message?: string } }>, fallback: string) => {
    setBusy(true);
    try {
      const { data } = await action();
      setFeedback({ tone: 'success', title: 'Saved', message: data.message || 'The approval was saved.' });
      await load();
    } catch (caught) {
      setFeedback({ tone: 'error', title: 'Could not save', message: readApiMessage(caught, fallback) });
    } finally {
      setBusy(false);
    }
  };

  const pending = requests.filter(item => item.status === MOVE_OUT_PENDING);

  const approve = (item: MoveOutRequest) => {
    const damageAmount = damage[item.requestId] ?? 0;
    if (!Number.isFinite(damageAmount) || damageAmount < 0) {
      setFeedback({ tone: 'error', title: 'Could not save', message: 'Damage cannot be negative.' });
      return;
    }
    void runAction(() => approveMoveOut(item.requestId, item.moveDate || localToday(), damageAmount, notes[item.requestId] ?? ''), 'Move-out could not be approved.');
  };

  const decline = (item: MoveOutRequest) => {
    const reason = (reasons[item.requestId] ?? '').trim();
    if (!reason) {
      setFeedback({ tone: 'error', title: 'Could not save', message: 'Enter a decline reason.' });
      return;
    }
    void runAction(() => declineMoveOut(item.requestId, reason), 'Move-out could not be declined.');
  };

  const confirmApplyDeposit = () => {
    if (feedback?.tone !== 'confirm') return;
    const { stay } = feedback;
    setFeedback(null);
    void runAction(() => applyDeposit(stay.stayId), 'Deposit could not be applied.');
  };

  return (
    <section className="occupancy-page">
      <header className="occupancy-heading">
        <span className="hero-icon"><AppIcon name="approvals" size={25} /></span>
        <div>
          <p className="eyebrow">OWNER DECISIONS</p>
          <h1>Move-in and move-out approvals</h1>
          <p className="subheader">Review pending move-in applications, approve move-out here, including damage, then apply the deposit.</p>
        </div>
      </header>
      {error && <p className="error" role="alert">{error}</p>}
      <section className="card occupancy-list">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="approvals" /></span>
          <div>
            <h2>Pending move-in</h2>
            <p className="subheader">{applications.length} pending application{applications.length === 1 ? '' : 's'}.</p>
          </div>
        </div>
        {applications.length === 0 ? <p className="empty-state">No pending move-in applications.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Pending move-in applications">
              <thead><tr><th>Applicant</th><th>Flat</th><th>Requested by</th><th>Move-in</th><th>Needed until</th><th>Identity</th><th>Action</th></tr></thead>
              <tbody>{applications.map(item => <tr key={item.requestId}>
                <td><strong>{item.tenantName}</strong><small className="rent-grace-date">{item.tenantEmail}</small></td>
                <td>{item.flatNumber} · Floor {item.floor}</td>
                <td>{item.requestedByEmail}</td>
                <td>{stayDateLabel(item.requestedMoveIn)}</td>
                <td>{stayDateLabel(item.neededUntil)}</td>
                <td><span className={`identity-status identity-${item.identityStatus.toLowerCase()}`}>{identityStatusLabel(item.identityStatus)}</span></td>
                <td><Link className="button secondary" to={ROUTE_PATHS.APP_OCCUPANCY}>Open occupancy</Link></td>
              </tr>)}</tbody>
            </table>
          </div>}
      </section>
      <section className="card occupancy-list">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="occupancy" /></span>
          <div>
            <h2>Pending move-out</h2>
            <p className="subheader">{pending.length} pending request{pending.length === 1 ? '' : 's'}.</p>
          </div>
        </div>
        {pending.length === 0 ? <p className="empty-state">No pending approvals.</p>
          : <div className="table-scroll">
            <table className="users-table approvals-table" aria-label="Pending move-out requests">
              <thead><tr><th>Flat</th><th>Tenant</th><th>Requested by</th><th>Move-out date</th><th>Damage</th><th>Note</th><th>Decline reason</th><th>Actions</th></tr></thead>
              <tbody>{pending.map(item => {
                const futureDate = Boolean(item.moveDate && item.moveDate > localToday());
                return <tr key={item.requestId}>
                  <td><strong>{item.flatNumber}</strong></td>
                  <td>{item.tenantName}</td>
                  <td>{item.requestedByEmail}</td>
                  <td>
                    <span>{item.moveDate || '—'}</span>
                    {futureDate && <small className="rent-grace-date">Approve on or after this date</small>}
                  </td>
                  <td><input type="number" aria-label={`Damage for ${item.flatNumber}`} value={damage[item.requestId] ?? 0} onChange={event => setDamage(current => ({ ...current, [item.requestId]: Number(event.target.value) }))} /></td>
                  <td><input aria-label={`Note for ${item.flatNumber}`} value={notes[item.requestId] ?? ''} onChange={event => setNotes(current => ({ ...current, [item.requestId]: event.target.value }))} /></td>
                  <td><input aria-label={`Decline reason for ${item.flatNumber}`} value={reasons[item.requestId] ?? ''} onChange={event => setReasons(current => ({ ...current, [item.requestId]: event.target.value }))} /></td>
                  <td>
                    <div className="approvals-actions">
                      <button type="button" disabled={busy || futureDate} onClick={() => approve(item)}>Approve</button>
                      <button type="button" className="secondary" disabled={busy} onClick={() => decline(item)}>Decline</button>
                    </div>
                  </td>
                </tr>;
              })}</tbody>
            </table>
          </div>}
      </section>
      <section className="card occupancy-list">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="ledger" /></span>
          <div>
            <h2>Closed stays</h2>
            <p className="subheader">{closedStays.length} closed stay{closedStays.length === 1 ? '' : 's'}. Deposit application writes a new line and keeps the collected deposit.</p>
          </div>
        </div>
        {closedStays.length === 0 ? <p className="empty-state">No closed stays yet.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Closed stays">
              <thead><tr><th>Flat</th><th>Tenant</th><th>Balance</th><th>Action</th></tr></thead>
              <tbody>{closedStays.map(stay => <tr key={stay.stayId}>
                <td><strong>{stay.flatNumber}</strong></td>
                <td>{stay.tenantName}</td>
                <td>{currency.format(stay.balance)}</td>
                <td><button type="button" disabled={busy || !canApplyDeposit(stay)} onClick={() => setFeedback({ tone: 'confirm', title: 'Apply this deposit?', message: `Apply the collected deposit for ${stay.flatNumber} · ${stay.tenantName}. The collected deposit line stays on the statement.`, stay })}>Apply deposit</button></td>
              </tr>)}</tbody>
            </table>
          </div>}
      </section>
      {feedback && <FeedbackModal title={feedback.title} message={feedback.message} tone={feedback.tone} onClose={() => setFeedback(null)}>
        {feedback.tone === 'confirm' && <>
          <button type="button" className="secondary" disabled={busy} onClick={() => setFeedback(null)}>Cancel</button>
          <button type="button" disabled={busy} onClick={() => confirmApplyDeposit()}>Apply deposit</button>
        </>}
      </FeedbackModal>}
    </section>
  );
};

export default ApprovalsPage;
