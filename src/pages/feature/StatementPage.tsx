import { useCallback, useEffect, useState } from 'react';
import { getLedger, getStatement } from '../../api/ledgerApi';
import AppIcon from '../../components/icons/AppIcon';
import { StayAccount } from '../../types/workflow.interfaces';
import { readApiMessage } from '../../utils/apiError';
import { displayRentDate, displayRentPeriod, rentStatusLabel } from '../../utils/rentStatus';

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });

type StatementPageProps = {
  title: string;
  summary: string;
};

const StatementPage = ({ title, summary }: StatementPageProps): JSX.Element => {
  const [stays, setStays] = useState<StayAccount[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const ledger = await getLedger();
      const stays = await Promise.all(ledger.data.stays.map(async stay => {
        const statement = await getStatement({ stayId: stay.stayId });
        return statement.data;
      }));
      setStays(stays);
      setError('');
    } catch (caught) {
      setError(readApiMessage(caught, 'The statement could not be loaded.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  return (
    <section className="occupancy-page">
      <header className="occupancy-heading">
        <span className="hero-icon"><AppIcon name="ledger" size={25} /></span>
        <div>
          <p className="eyebrow">OWN STAY</p>
          <h1>{title}</h1>
          <p className="subheader">{summary}</p>
        </div>
      </header>
      {error && <p className="error" role="alert">{error}</p>}
      {loading ? <p className="page-status">Loading statement…</p> : stays.length === 0
        ? <section className="card"><p className="empty-state">No stay is stored for this account yet.</p></section>
        : stays.map(stay => (
          <section className="card occupancy-list" key={stay.stayId}>
            <div className="dashboard-section-heading">
              <span className="section-icon"><AppIcon name="flat" /></span>
              <div>
                <h2>{stay.flatNumber}</h2>
                <p className="subheader">Balance {currency.format(stay.balance)} · Late fee {currency.format(stay.lateFee)} · Paid by {stay.lastPaymentMethod || '—'}</p>
              </div>
            </div>
            <div className="building-stats-grid tenant-rent-stats">
              <article className="building-stat">
                <span className="stat-label">Rent due day</span>
                <strong>{stay.dueDay}<small> of each month after the first month</small></strong>
              </article>
              <article className="building-stat">
                <span className="stat-label">Grace period</span>
                <strong>{stay.graceDays}<small> days after due day</small></strong>
              </article>
              <article className="building-stat">
                <span className="stat-label">Monthly rent</span>
                <strong>{currency.format(stay.monthlyRent)}</strong>
              </article>
              <article className="building-stat">
                <span className="stat-label">Last payment</span>
                <strong>{stay.lastPaymentDate ? new Date(stay.lastPaymentDate).toLocaleDateString() : '—'}</strong>
              </article>
            </div>
            <p className="hint tenant-pay-note">Pay rent at the office by cash, UPI, debit card, or credit card. RentLine does not collect a card number. After the office receives the money, the manager records it and your statement updates.</p>
            {(stay.rentCharges ?? []).length === 0
              ? <p className="empty-state">No monthly rent charge has been posted for this stay yet.</p>
              : <div className="table-scroll">
                <table className="users-table" aria-label={`Rent due for ${stay.flatNumber}`}>
                  <thead><tr><th>Period</th><th>Due date</th><th>Remaining</th><th>Status</th></tr></thead>
                  <tbody>{stay.rentCharges.map(charge => <tr key={charge.chargeLineId}>
                    <td>{displayRentPeriod(charge.period)}</td>
                    <td><span>{displayRentDate(charge.dueDate)}</span><small className="rent-grace-date">Grace through {displayRentDate(charge.graceEndsOn)}</small></td>
                    <td>{currency.format(charge.amountRemaining)}</td>
                    <td><span className={`rent-status rent-status-${charge.status.toLowerCase().replace('_', '-')}`}>{rentStatusLabel(charge.status)}</span></td>
                  </tr>)}</tbody>
                </table>
              </div>}
            {stay.lines.length === 0 ? <p className="empty-state">No statement lines yet.</p>
              : <div className="table-scroll">
                <table className="users-table" aria-label={`Statement for ${stay.flatNumber}`}>
                  <thead><tr><th>Date</th><th>Type</th><th>Amount</th><th>Reason</th></tr></thead>
                  <tbody>{stay.lines.map(line => <tr key={line.id}>
                    <td>{line.postedAt.slice(0, 10)}</td>
                    <td>{line.type}</td>
                    <td>{currency.format(line.amount)}</td>
                    <td>{line.reason || line.period || '—'}</td>
                  </tr>)}</tbody>
                </table>
              </div>}
          </section>
        ))}
    </section>
  );
};

export default StatementPage;
