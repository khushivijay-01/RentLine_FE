import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getVisitorLogs, recordVisitorLog, updateVisitorLog } from '../../api/gateApi';
import AppIcon from '../../components/icons/AppIcon';
import FeedbackModal from '../../components/feedback-modal/FeedbackModal';
import { VisitorLog } from '../../types/workflow.interfaces';
import { readApiMessage } from '../../utils/apiError';
import { formatGateTime, toDateTimeLocal, toIsoTime } from '../../utils/gateTime';
import {
  dateRangeError,
  localDateFromIso,
  localToday,
  VISITOR_REGISTER_MAX_DAYS,
} from '../../utils/localDate';
import { scrollToForm } from '../../utils/scrollToForm';

type Feedback = { tone: 'success' | 'error'; title: string; message: string };

const VisitorRegisterPage = (): JSX.Element => {
  const formRef = useRef<HTMLElement>(null);
  const today = localToday();
  const [logs, setLogs] = useState<VisitorLog[]>([]);
  const [personName, setPersonName] = useState('');
  const [phone, setPhone] = useState('');
  const [checkedInAt, setCheckedInAt] = useState(toDateTimeLocal());
  const [checkedOutAt, setCheckedOutAt] = useState('');
  const [editId, setEditId] = useState(0);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [fromDate, setFromDate] = useState(today);
  const [toDate, setToDate] = useState(today);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const rangeError = dateRangeError(fromDate, toDate, VISITOR_REGISTER_MAX_DAYS);

  const load = useCallback(async () => {
    try {
      const { data } = await getVisitorLogs();
      setLogs(data);
      setError('');
    } catch (caught) {
      setError(readApiMessage(caught, 'The visitor register could not be loaded.'));
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const visible = useMemo(() => {
    if (rangeError) return [];
    const query = search.trim().toLowerCase();
    return logs.filter(item => {
      const checkInDate = localDateFromIso(item.checkedInAt);
      const matchesSearch = !query
        || item.personName.toLowerCase().includes(query)
        || item.phone.includes(query);
      const matchesStatus = !status
        || (status === 'INSIDE' && !item.checkedOutAt)
        || (status === 'LEFT' && Boolean(item.checkedOutAt));
      const matchesDate = checkInDate >= fromDate && checkInDate <= toDate;
      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [logs, search, status, fromDate, toDate, rangeError]);

  const resetForm = () => {
    setPersonName('');
    setPhone('');
    setCheckedInAt(toDateTimeLocal());
    setCheckedOutAt('');
    setEditId(0);
  };

  const startEdit = (item: VisitorLog) => {
    setEditId(item.id);
    setPersonName(item.personName);
    setPhone(item.phone);
    setCheckedInAt(toDateTimeLocal(item.checkedInAt));
    setCheckedOutAt(item.checkedOutAt ? toDateTimeLocal(item.checkedOutAt) : '');
    scrollToForm(formRef.current);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    try {
      const payload = [personName, phone, toIsoTime(checkedInAt), toIsoTime(checkedOutAt)] as const;
      const { data } = editId > 0
        ? await updateVisitorLog(editId, ...payload)
        : await recordVisitorLog(...payload);
      setFeedback({ tone: 'success', title: editId > 0 ? 'Visitor updated' : 'Visitor saved', message: data.message });
      resetForm();
      await load();
    } catch (caught) {
      setFeedback({ tone: 'error', title: 'Could not save visitor', message: readApiMessage(caught, 'The visitor entry could not be saved.') });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="occupancy-page">
      <header className="occupancy-heading">
        <span className="hero-icon"><AppIcon name="occupancy" size={25} /></span>
        <div>
          <p className="eyebrow">BUILDING ENTRY</p>
          <h1>Visitor register</h1>
          <p className="subheader">Record anyone who enters the building by name, phone, check-in time, and check-out time. The list starts with today. Use a date range of up to 10 days for older entries. Amounts stay hidden.</p>
        </div>
      </header>
      {error && <p className="error" role="alert">{error}</p>}
      <section className="card occupancy-application" ref={formRef}>
        {editId > 0 && <p className="subheader">Editing {personName}. Change the details, then save the visitor.</p>}
        <form className="occupancy-direct-form" onSubmit={event => void submit(event)}>
          <label>Name<input value={personName} onChange={event => setPersonName(event.target.value)} /></label>
          <label>Phone<input value={phone} onChange={event => setPhone(event.target.value)} inputMode="numeric" maxLength={10} /></label>
          <label>Check-in time<input type="datetime-local" value={checkedInAt} onChange={event => setCheckedInAt(event.target.value)} /></label>
          <label>Check-out time<input type="datetime-local" value={checkedOutAt} onChange={event => setCheckedOutAt(event.target.value)} /></label>
          <button type="submit" disabled={busy}>{editId > 0 ? 'Save visitor' : 'Save entry'}</button>
          {editId > 0 && <button type="button" className="secondary" onClick={resetForm}>Cancel edit</button>}
        </form>
      </section>
      <section className="card occupancy-application">
        <form className="list-filters" onSubmit={event => event.preventDefault()}>
          <label>Search
            <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Name or phone" />
          </label>
          <label>Status
            <select value={status} onChange={event => setStatus(event.target.value)}>
              <option value="">All visitors</option>
              <option value="INSIDE">Still inside</option>
              <option value="LEFT">Checked out</option>
            </select>
          </label>
          <label>From
            <input type="date" value={fromDate} onChange={event => setFromDate(event.target.value)} />
          </label>
          <label>To
            <input type="date" value={toDate} onChange={event => setToDate(event.target.value)} />
          </label>
          <button type="button" className="secondary" onClick={() => { setSearch(''); setStatus(''); setFromDate(today); setToDate(today); }}>Clear filters</button>
        </form>
        {rangeError && <p className="error" role="alert">{rangeError}</p>}
      </section>
      <section className="card occupancy-list">
        {visible.length === 0 ? <p className="empty-state">No visitor register entries match this search.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Visitor register">
              <thead><tr><th>Name</th><th>Phone</th><th>Check-in</th><th>Check-out</th><th>Guard</th><th> </th></tr></thead>
              <tbody>{visible.map(item => <tr key={item.id}>
                <td>{item.personName}</td>
                <td>{item.phone}</td>
                <td>{formatGateTime(item.checkedInAt)}</td>
                <td>{item.checkedOutAt ? formatGateTime(item.checkedOutAt) : 'Still inside'}</td>
                <td>{item.guardName}</td>
                <td>
                  <button type="button" className="secondary" onClick={() => startEdit(item)}>Edit</button>
                </td>
              </tr>)}</tbody>
            </table>
          </div>}
      </section>
      {feedback && <FeedbackModal title={feedback.title} message={feedback.message} tone={feedback.tone} onClose={() => setFeedback(null)} />}
    </section>
  );
};

export default VisitorRegisterPage;
