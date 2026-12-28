import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { approveGuest, deleteGuest, getGuests, updateGuest } from '../../api/gateApi';
import { getGateEntries } from '../../api/gateApi';
import AppIcon from '../../components/icons/AppIcon';
import FeedbackModal from '../../components/feedback-modal/FeedbackModal';
import { GateEntry, GuestApproval } from '../../types/workflow.interfaces';
import { readApiMessage } from '../../utils/apiError';
import { localToday } from '../../utils/localDate';
import { phoneError } from '../../utils/passwordValidation';
import { scrollToForm } from '../../utils/scrollToForm';

type Feedback =
  | { tone: 'success' | 'error'; title: string; message: string }
  | { tone: 'confirm'; title: string; message: string; guest: GuestApproval };

const GuestsPage = (): JSX.Element => {
  const formRef = useRef<HTMLElement>(null);
  const [guests, setGuests] = useState<GuestApproval[]>([]);
  const [checkIns, setCheckIns] = useState<GateEntry[]>([]);
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(localToday());
  const [editId, setEditId] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const [guestResponse, gateResponse] = await Promise.all([getGuests(), getGateEntries()]);
      setGuests(guestResponse.data);
      setCheckIns(gateResponse.data.recentCheckIns ?? gateResponse.data.entries);
      setError('');
    } catch (caught) {
      setError(readApiMessage(caught, 'Guest approvals could not be loaded.'));
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!guestName.trim()) {
      setFeedback({ tone: 'error', title: 'Could not approve guest', message: 'Enter the guest name.' });
      return;
    }
    const nextPhoneError = phoneError(phone);
    if (nextPhoneError) {
      setFeedback({ tone: 'error', title: 'Could not approve guest', message: nextPhoneError });
      return;
    }
    setBusy(true);
    try {
      const { data } = editId > 0 ? await updateGuest(editId, guestName.trim(), phone.trim(), date) : await approveGuest(guestName.trim(), phone.trim(), date);
      setFeedback({ tone: 'success', title: editId > 0 ? 'Guest updated' : 'Guest approved', message: data.message });
      setGuestName('');
      setPhone('');
      setEditId(0);
      await load();
    } catch (caught) {
      setFeedback({ tone: 'error', title: 'Could not approve guest', message: readApiMessage(caught, 'The guest could not be approved.') });
    } finally {
      setBusy(false);
    }
  };

  const confirmDeleteGuest = async () => {
    if (feedback?.tone !== 'confirm') return;
    const { guest } = feedback;
    setFeedback(null);
    setBusy(true);
    try {
      const { data } = await deleteGuest(guest.id);
      setFeedback({ tone: 'success', title: 'Guest deleted', message: data.message || 'Guest approval deleted.' });
      await load();
    } catch (caught) {
      setFeedback({ tone: 'error', title: 'Could not delete guest', message: readApiMessage(caught, 'The guest approval could not be deleted.') });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="occupancy-page">
      <header className="occupancy-heading">
        <span className="hero-icon"><AppIcon name="occupancy" size={25} /></span>
        <div>
          <p className="eyebrow">FLAT VISITORS</p>
          <h1>Guests</h1>
          <p className="subheader">Approve a guest for your flat by name, phone, and date. Recent gate check-ins appear below.</p>
        </div>
      </header>
      {error && <p className="error" role="alert">{error}</p>}
      <section className="card occupancy-application" ref={formRef}>
        {editId > 0 && <p className="subheader">Editing {guestName}. Change the details, then save the guest.</p>}
        <form className="occupancy-direct-form" onSubmit={event => void submit(event)}>
          <label>Guest name<input value={guestName} onChange={event => setGuestName(event.target.value)} /></label>
          <label>Phone<input value={phone} onChange={event => setPhone(event.target.value)} inputMode="numeric" maxLength={10} /></label>
          <label>Date<input type="date" min={localToday()} value={date} onChange={event => setDate(event.target.value)} /></label>
          <button type="submit" disabled={busy}>{editId > 0 ? 'Save guest' : 'Approve guest'}</button>
        </form>
      </section>
      <section className="card occupancy-list">
        {guests.length === 0 ? <p className="empty-state">No guest approvals yet.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Guest approvals">
              <thead><tr><th>Guest</th><th>Phone</th><th>Date</th><th>Flat</th><th> </th></tr></thead>
              <tbody>{guests.map(item => <tr key={item.id}>
                <td>{item.guestName}</td>
                <td>{item.phone || '—'}</td>
                <td>{item.date}</td>
                <td>{item.flatNumber}</td>
                <td>
                  <button type="button" className="secondary" disabled={busy} onClick={() => { setEditId(item.id); setGuestName(item.guestName); setPhone(item.phone); setDate(item.date); scrollToForm(formRef.current); }}>Edit</button>
                  {' '}
                  <button type="button" className="secondary" disabled={busy} onClick={() => setFeedback({ tone: 'confirm', title: 'Delete this guest?', message: `${item.guestName} will no longer be approved for ${item.date}.`, guest: item })}>Delete</button>
                </td>
              </tr>)}</tbody>
            </table>
          </div>}
      </section>
      <section className="card occupancy-list">
        <h2>Recent check-ins</h2>
        {checkIns.length === 0 ? <p className="empty-state">No gate entries yet.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Recent check-ins">
              <thead><tr><th>Person</th><th>Kind</th><th>Direction</th><th>Time</th></tr></thead>
              <tbody>{checkIns.map(item => <tr key={item.id}>
                <td>{item.personName}</td>
                <td>{item.kind}</td>
                <td>{item.direction}</td>
                <td>{item.enteredAt}</td>
              </tr>)}</tbody>
            </table>
          </div>}
      </section>
      {feedback && <FeedbackModal title={feedback.title} message={feedback.message} tone={feedback.tone} onClose={() => setFeedback(null)}>
        {feedback.tone === 'confirm' && <>
          <button type="button" className="secondary" disabled={busy} onClick={() => setFeedback(null)}>Cancel</button>
          <button type="button" className="danger-button" disabled={busy} onClick={() => void confirmDeleteGuest()}>Delete guest</button>
        </>}
      </FeedbackModal>}
    </section>
  );
};

export default GuestsPage;
