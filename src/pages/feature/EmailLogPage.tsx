import { useCallback, useEffect, useMemo, useState } from 'react';
import { getEmailLog } from '../../api/emailLogApi';
import AppIcon from '../../components/icons/AppIcon';
import { EMAIL_RESULT_FAILED, EMAIL_RESULT_SENT } from '../../constants/workflow';
import { EmailNotice } from '../../types/workflow.interfaces';
import { readApiMessage } from '../../utils/apiError';
import { localDateFromIso, optionalDateRangeError } from '../../utils/localDate';

const EmailLogPage = (): JSX.Element => {
  const [notices, setNotices] = useState<EmailNotice[]>([]);
  const [resultFilter, setResultFilter] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const rangeError = optionalDateRangeError(fromDate, toDate);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getEmailLog();
      setNotices(response.data);
      setError('');
    } catch (caught) {
      setError(readApiMessage(caught, 'Email notices could not be loaded.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const visible = useMemo(() => {
    if (rangeError) return [];
    return notices.filter(item => {
      const noticeDate = localDateFromIso(item.sentAt);
      const matchesResult = !resultFilter || item.result === resultFilter;
      const matchesFrom = !fromDate || noticeDate >= fromDate;
      const matchesTo = !toDate || noticeDate <= toDate;
      return matchesResult && matchesFrom && matchesTo;
    });
  }, [notices, resultFilter, fromDate, toDate, rangeError]);

  const clearFilters = () => {
    setResultFilter('');
    setFromDate('');
    setToDate('');
  };

  return (
    <section className="occupancy-page">
      <header className="occupancy-heading">
        <span className="hero-icon"><AppIcon name="complaints" size={25} /></span>
        <div>
          <p className="eyebrow">BUILDING NOTICES</p>
          <h1>Email notices</h1>
          <p className="subheader">Every saved action writes a notice. A failed send does not undo the saved work. Filter by sent or failed, and by date.</p>
        </div>
      </header>
      {error && <p className="error" role="alert">{error}</p>}
      <section className="card occupancy-application">
        <form className="list-filters" onSubmit={event => event.preventDefault()}>
          <label>Result
            <select value={resultFilter} onChange={event => setResultFilter(event.target.value)}>
              <option value="">All results</option>
              <option value={EMAIL_RESULT_SENT}>Sent</option>
              <option value={EMAIL_RESULT_FAILED}>Failed</option>
            </select>
          </label>
          <label>From
            <input type="date" value={fromDate} onChange={event => setFromDate(event.target.value)} />
          </label>
          <label>To
            <input type="date" value={toDate} onChange={event => setToDate(event.target.value)} />
          </label>
          <button type="button" className="secondary" onClick={clearFilters}>Clear filters</button>
        </form>
        {rangeError && <p className="error" role="alert">{rangeError}</p>}
      </section>
      <section className="card occupancy-list">
        {loading ? <p className="page-status">Loading email notices…</p>
          : notices.length === 0 ? <p className="empty-state">No email notices yet.</p>
            : visible.length === 0 ? <p className="empty-state">No email notices match these filters.</p>
              : <div className="table-scroll">
                <table className="users-table" aria-label="Email notices">
                  <thead><tr><th>Sent</th><th>Role</th><th>Recipient</th><th>Subject</th><th>Result</th></tr></thead>
                  <tbody>{visible.map(item => <tr key={item.id}>
                    <td>{item.sentAt.slice(0, 19).replace('T', ' ')}</td>
                    <td>{item.recipientRole}</td>
                    <td>{item.recipientEmail}</td>
                    <td>{item.subject}</td>
                    <td>{item.result}</td>
                  </tr>)}</tbody>
                </table>
              </div>}
      </section>
    </section>
  );
};

export default EmailLogPage;
