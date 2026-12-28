import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getLedger, getReceipts, runFees } from '../../api/ledgerApi';
import AppIcon from '../../components/icons/AppIcon';
import FeedbackModal from '../../components/feedback-modal/FeedbackModal';
import { ROLE_NAMES } from '../../constants/roles';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { useAppSelector } from '../../redux/hooks';
import { LedgerData, PaymentReceipt } from '../../types/workflow.interfaces';
import { readApiMessage } from '../../utils/apiError';
import { displayLedgerDate } from '../../utils/occupancyLabels';
import { displayRentDate, displayRentPeriod, rentStatusLabel } from '../../utils/rentStatus';

type Feedback = { tone: 'success' | 'error'; title: string; message: string };

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });

const LedgerPage = (): JSX.Element => {
  const role = useAppSelector(state => state.user.profile?.roleName) ?? '';
  const isManager = role === ROLE_NAMES.MANAGER;
  const navigate = useNavigate();
  const [data, setData] = useState<LedgerData>({ stays: [], lines: [] });
  const [receipts, setReceipts] = useState<PaymentReceipt[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [response, receiptResponse] = await Promise.all([getLedger(), getReceipts()]);
      setData(response.data);
      setReceipts(receiptResponse.data);
      setError('');
    } catch (caught) {
      setError(readApiMessage(caught, 'Ledger lines could not be loaded.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const openRentCharges = data.stays.flatMap(stay =>
    (stay.rentCharges ?? [])
      .filter(charge => charge.amountRemaining > 0)
      .map(charge => ({ stay, charge })),
  ).sort((left, right) => left.charge.dueDate.localeCompare(right.charge.dueDate));

  const postFees = async () => {
    setBusy(true);
    try {
      const { data: result } = await runFees();
      setFeedback({ tone: 'success', title: 'Late fees', message: result.message || 'Late fees were checked.' });
      await load();
    } catch (caught) {
      setFeedback({ tone: 'error', title: 'Could not post late fees', message: readApiMessage(caught, 'Late fees could not be posted.') });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="occupancy-page">
      <header className="occupancy-heading">
        <span className="hero-icon"><AppIcon name="money" size={25} /></span>
        <div>
          <p className="eyebrow">RENT LEDGER</p>
          <h1>Ledger</h1>
          <p className="subheader">Every stay line stays insert-only. Balance is the sum of those lines.</p>
        </div>
      </header>
      {error && <p className="error" role="alert">{error}</p>}
      <section className="card occupancy-application">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="money" /></span>
          <div>
            <h2>Late fees</h2>
            <p className="subheader">The program posts the building fee after grace. A fee amount is never typed here.</p>
          </div>
        </div>
        <button type="button" disabled={busy} onClick={() => void postFees()}>Post late fees</button>
      </section>
      <section className="card occupancy-list">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="calendar" /></span>
          <div>
            <h2>Rent due and collection status</h2>
            <p className="subheader">{openRentCharges.length} unpaid rent charge{openRentCharges.length === 1 ? '' : 's'} across these stays.</p>
          </div>
        </div>
        {loading ? <p className="page-status">Checking rent charges…</p> : openRentCharges.length === 0
          ? <p className="empty-state">No unpaid monthly rent charges. Run monthly rent to create this period’s charges.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Rent due status">
              <thead><tr><th>Tenant</th><th>Flat</th><th>Period</th><th>Due date</th><th>Remaining</th><th>Status</th><th>Next step</th></tr></thead>
              <tbody>{openRentCharges.map(({ stay, charge }) => <tr key={charge.chargeLineId}>
                <td>{stay.tenantName}</td>
                <td><strong>{stay.flatNumber}</strong></td>
                <td>{displayRentPeriod(charge.period)}</td>
                <td><span>{displayRentDate(charge.dueDate)}</span><small className="rent-grace-date">Grace through {displayRentDate(charge.graceEndsOn)}</small></td>
                <td>{currency.format(charge.amountRemaining)}</td>
                <td><span className={`rent-status rent-status-${charge.status.toLowerCase().replace('_', '-')}`}>{rentStatusLabel(charge.status)}</span></td>
                <td>{isManager
                  ? <button type="button" className="secondary" onClick={() => navigate(`${ROUTE_PATHS.APP_PAYMENTS}?flatId=${stay.flatId}`)}>Record payment</button>
                  : <span className="hint">Assigned manager records payment after receipt.</span>}</td>
              </tr>)}</tbody>
            </table>
          </div>}
        <p className="hint">Record a payment only after the office has actually received it. RentLine does not collect card or bank payments.</p>
      </section>
      <section className="card occupancy-list">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="ledger" /></span>
          <div>
            <h2>Stay balances</h2>
            <p className="subheader">{data.stays.length} stay{data.stays.length === 1 ? '' : 's'}.</p>
          </div>
        </div>
        {loading ? <p className="page-status">Loading ledger…</p> : data.stays.length === 0
          ? <p className="empty-state">No ledger lines yet.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Stay balances">
              <thead><tr><th>Flat</th><th>Tenant</th><th>Balance</th><th>Late fee</th><th>Paid by</th><th>Last payment</th></tr></thead>
              <tbody>{data.stays.map(stay => <tr key={stay.stayId}>
                <td><strong>{stay.flatNumber}</strong></td>
                <td>{stay.tenantName}</td>
                <td>{currency.format(stay.balance)}</td>
                <td>{currency.format(stay.lateFee)}</td>
                <td>{stay.lastPaymentMethod || '—'}</td>
                <td>{displayLedgerDate(stay.lastPaymentDate)}</td>
              </tr>)}</tbody>
            </table>
          </div>}
      </section>
      <section className="card occupancy-list">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="list" /></span>
          <div>
            <h2>Ledger lines</h2>
            <p className="subheader">Charges, payments, deposits, fees, damage, and adjustments.</p>
          </div>
        </div>
        {data.lines.length === 0 ? <p className="empty-state">No ledger lines yet.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Ledger lines">
              <thead><tr><th>Flat</th><th>Tenant</th><th>Type</th><th>Amount</th><th>Period</th></tr></thead>
              <tbody>{data.lines.map(line => <tr key={line.id}>
                <td>{line.flatNumber}</td>
                <td>{line.tenantName}</td>
                <td>{line.type}</td>
                <td>{currency.format(line.amount)}</td>
                <td>{line.period || '—'}</td>
              </tr>)}</tbody>
            </table>
          </div>}
      </section>
      <section className="card occupancy-list">
        <h2>Receipts</h2>
        {receipts.length === 0 ? <p className="empty-state">No receipts yet.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Ledger receipts">
              <thead><tr><th>Receipt</th><th>Flat</th><th>Amount</th><th>Method</th><th>Date</th></tr></thead>
              <tbody>{receipts.map(item => <tr key={item.id}>
                <td>{item.receiptNumber}</td>
                <td>{item.flatNumber}</td>
                <td>{currency.format(item.amount)}</td>
                <td>{item.method}</td>
                <td>{item.paidOn}</td>
              </tr>)}</tbody>
            </table>
          </div>}
      </section>
      {feedback && <FeedbackModal title={feedback.title} message={feedback.message} tone={feedback.tone} onClose={() => setFeedback(null)} />}
    </section>
  );
};

export default LedgerPage;
