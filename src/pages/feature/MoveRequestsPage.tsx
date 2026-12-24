import { FormEvent, useCallback, useEffect, useState } from 'react';
import { getOccupancy, requestMoveOut, updateMoveOut, withdrawMoveOut } from '../../api/occupancyApi';
import { MOVE_OUT_PENDING } from '../../constants/workflow';
import AppIcon from '../../components/icons/AppIcon';
import FeedbackModal from '../../components/feedback-modal/FeedbackModal';
import { CurrentOccupancy, MoveOutRequest } from '../../types/occupancy.interfaces';
import { StayAccount } from '../../types/workflow.interfaces';
import { getLedger } from '../../api/ledgerApi';
import { readApiMessage } from '../../utils/apiError';
import { localToday } from '../../utils/localDate';

type Feedback = { tone: 'success' | 'error'; title: string; message: string };

const MoveRequestsPage = (): JSX.Element => {
  const [residents, setResidents] = useState<CurrentOccupancy[]>([]);
  const [stays, setStays] = useState<StayAccount[]>([]);
  const [requests, setRequests] = useState<MoveOutRequest[]>([]);
  const [flatId, setFlatId] = useState(0);
  const [moveOutDate, setMoveOutDate] = useState(localToday());
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const [occupancy, ledger] = await Promise.all([getOccupancy(), getLedger()]);
      setResidents(occupancy.data.currentOccupancy);
      setRequests(occupancy.data.moveOutRequests ?? []);
      setStays(ledger.data.stays.filter(stay => stay.isCurrent));
      setError('');
    } catch (caught) {
      setError(readApiMessage(caught, 'Move requests could not be loaded.'));
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    try {
      const { data } = await requestMoveOut(flatId, moveOutDate);
      setFeedback({ tone: 'success', title: 'Move-out requested', message: data.message });
      await load();
    } catch (caught) {
      setFeedback({ tone: 'error', title: 'Could not request move-out', message: readApiMessage(caught, 'The move-out request could not be sent.') });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="occupancy-page">
      <header className="occupancy-heading">
        <span className="hero-icon"><AppIcon name="approvals" size={25} /></span>
        <div>
          <p className="eyebrow">MANAGER REQUESTS</p>
          <h1>Move requests</h1>
          <p className="subheader">Move-in applications stay on Occupancy. Request move-out here for the owner to approve.</p>
        </div>
      </header>
      {error && <p className="error" role="alert">{error}</p>}
      <section className="card occupancy-application">
        <form className="occupancy-direct-form" onSubmit={event => void submit(event)}>
          <label>Occupied flat
            <select value={flatId} onChange={event => setFlatId(Number(event.target.value))}>
              <option value={0}>Choose a flat</option>
              {stays.map(stay => <option key={stay.stayId} value={stay.flatId}>{stay.flatNumber} · {stay.tenantName}</option>)}
            </select>
          </label>
          <label>Move-out date<input type="date" min={stays.find(stay => stay.flatId === flatId)?.moveIn} value={moveOutDate} onChange={event => setMoveOutDate(event.target.value)} /></label>
          <button type="submit" disabled={busy || flatId === 0}>Request move-out</button>
        </form>
        <p className="hint">Choose the move-out date, including a future date. The owner can approve on or after that date. {residents.length} occupied flat{residents.length === 1 ? '' : 's'}.</p>
      </section>
      <section className="card occupancy-list">
        {requests.length === 0 ? <p className="empty-state">No move requests yet.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Move-out requests">
              <thead><tr><th>Flat</th><th>Tenant</th><th>Date</th><th>Status</th><th> </th></tr></thead>
              <tbody>{requests.map(item => <tr key={item.requestId}>
                <td>{item.flatNumber}</td>
                <td>{item.tenantName}</td>
                <td>{item.moveDate}</td>
                <td>{item.status}</td>
                <td>{item.status === MOVE_OUT_PENDING && <>
                  <button type="button" className="secondary" disabled={busy} onClick={() => void updateMoveOut(item.requestId, item.flatId, moveOutDate).then(load)}>Update date</button>
                  {' '}
                  <button type="button" className="secondary" disabled={busy} onClick={() => void withdrawMoveOut(item.requestId).then(load)}>Withdraw</button>
                </>}</td>
              </tr>)}</tbody>
            </table>
          </div>}
      </section>
      {feedback && <FeedbackModal title={feedback.title} message={feedback.message} tone={feedback.tone} onClose={() => setFeedback(null)} />}
    </section>
  );
};

export default MoveRequestsPage;
