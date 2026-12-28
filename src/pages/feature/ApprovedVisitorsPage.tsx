import { useCallback, useEffect, useMemo, useState } from 'react';
import { checkInVisitor, getApprovedVisitors } from '../../api/gateApi';
import AppIcon from '../../components/icons/AppIcon';
import FeedbackModal from '../../components/feedback-modal/FeedbackModal';
import { GATE_DIRECTION_IN, GATE_DIRECTION_OUT, GATE_KIND_GUEST, GATE_KIND_WORKER, GATE_STATUS_OUTDATED, GATE_STATUS_UPCOMING } from '../../constants/workflow';
import { ApprovedVisitor } from '../../types/workflow.interfaces';
import { readApiMessage } from '../../utils/apiError';

type Feedback = { tone: 'success' | 'error'; title: string; message: string };

const ApprovedVisitorsPage = (): JSX.Element => {
  const [visitors, setVisitors] = useState<ApprovedVisitor[]>([]);
  const [search, setSearch] = useState('');
  const [kind, setKind] = useState('');
  const [date, setDate] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [error, setError] = useState('');
  const [busyKey, setBusyKey] = useState('');

  const load = useCallback(async () => {
    try {
      const { data } = await getApprovedVisitors();
      setVisitors(data);
      setError('');
    } catch (caught) {
      setError(readApiMessage(caught, 'Approved visitors could not be loaded.'));
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();
    return visitors.filter(item => {
      const matchesSearch = !query
        || item.name.toLowerCase().includes(query)
        || item.flatNumber.toLowerCase().includes(query)
        || item.phone.includes(query);
      const matchesKind = !kind || item.kind === kind;
      const matchesDate = !date || item.date === date;
      return matchesSearch && matchesKind && matchesDate;
    });
  }, [visitors, search, kind, date]);

  const record = async (item: ApprovedVisitor, direction: string) => {
    const key = `${item.kind}-${item.id}-${direction}`;
    setBusyKey(key);
    try {
      const { data } = await checkInVisitor(item.flatNumber, item.name, item.kind, direction);
      setFeedback({
        tone: 'success',
        title: direction === GATE_DIRECTION_IN ? 'Checked in' : 'Checked out',
        message: data.message,
      });
      await load();
    } catch (caught) {
      setFeedback({
        tone: 'error',
        title: direction === GATE_DIRECTION_IN ? 'Check-in refused' : 'Check-out refused',
        message: readApiMessage(caught, 'The gate entry could not be saved.'),
      });
    } finally {
      setBusyKey('');
    }
  };

  return (
    <section className="occupancy-page">
      <header className="occupancy-heading">
        <span className="hero-icon"><AppIcon name="approvals" size={25} /></span>
        <div>
          <p className="eyebrow">APPROVED LIST</p>
          <h1>Approved visitors</h1>
          <p className="subheader">See guests the tenant approved and workers the manager assigned. Check in once, then check out once. Outdated approvals stay visible with no gate action. Amounts stay hidden.</p>
        </div>
      </header>
      {error && <p className="error" role="alert">{error}</p>}
      <section className="card occupancy-application">
        <form className="list-filters" onSubmit={event => event.preventDefault()}>
          <label>Search
            <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Name, flat, or phone" />
          </label>
          <label>Kind
            <select value={kind} onChange={event => setKind(event.target.value)}>
              <option value="">All kinds</option>
              <option value={GATE_KIND_GUEST}>GUEST</option>
              <option value={GATE_KIND_WORKER}>WORKER</option>
            </select>
          </label>
          <label>Date
            <input type="date" value={date} onChange={event => setDate(event.target.value)} />
          </label>
          <button type="button" className="secondary" onClick={() => { setSearch(''); setKind(''); setDate(''); }}>Clear filters</button>
        </form>
      </section>
      <section className="card occupancy-list">
        {visible.length === 0 ? <p className="empty-state">No approved guests or assigned workers match this search.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Approved visitors">
              <thead><tr><th>Name</th><th>Phone</th><th>Flat</th><th>Kind</th><th>Date</th><th>Status</th><th> </th></tr></thead>
              <tbody>{visible.map(item => <tr key={`${item.kind}-${item.id}`}>
                <td>{item.name}</td>
                <td>{item.phone || '—'}</td>
                <td>{item.flatNumber}</td>
                <td>{item.kind}</td>
                <td>{item.date}</td>
                <td>{item.status || (item.inside ? 'Inside' : 'Outside')}</td>
                <td>
                  {item.status === GATE_STATUS_OUTDATED || item.status === GATE_STATUS_UPCOMING
                    ? '—'
                    : <>
                      <button type="button" disabled={busyKey !== '' || !item.canCheckIn} onClick={() => void record(item, GATE_DIRECTION_IN)}>Check in</button>
                      {' '}
                      <button type="button" className="secondary" disabled={busyKey !== '' || !item.canCheckOut} onClick={() => void record(item, GATE_DIRECTION_OUT)}>Check out</button>
                    </>}
                </td>
              </tr>)}</tbody>
            </table>
          </div>}
      </section>
      {feedback && <FeedbackModal title={feedback.title} message={feedback.message} tone={feedback.tone} onClose={() => setFeedback(null)} />}
    </section>
  );
};

export default ApprovedVisitorsPage;
