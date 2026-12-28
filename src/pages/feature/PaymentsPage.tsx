import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getLedger, getReceipts, recordAdjustment, recordDeposit, recordPayment, runFees, runRent } from '../../api/ledgerApi';
import AppIcon from '../../components/icons/AppIcon';
import FeedbackModal from '../../components/feedback-modal/FeedbackModal';
import { PAYMENT_METHODS } from '../../constants/workflow';
import { PaymentReceipt, StayAccount } from '../../types/workflow.interfaces';
import { readApiMessage } from '../../utils/apiError';
import { localToday } from '../../utils/localDate';

type Feedback = { tone: 'success' | 'error'; title: string; message: string };
const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
const currentPeriod = () => localToday().slice(0, 7);
const PERIOD_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;
const paymentMethodLabel = (method: string): string =>
  PAYMENT_METHODS.find(item => item.value === method)?.label ?? method;
const isPositiveAmount = (amount: number): boolean => Number.isFinite(amount) && amount > 0;
const isNonZeroAmount = (amount: number): boolean => Number.isFinite(amount) && amount !== 0;

const PaymentsPage = (): JSX.Element => {
  const [searchParams] = useSearchParams();
  const paymentFormRef = useRef<HTMLFormElement>(null);
  const [stays, setStays] = useState<StayAccount[]>([]);
  const [receipts, setReceipts] = useState<PaymentReceipt[]>([]);
  const [flatId, setFlatId] = useState(0);
  const [period, setPeriod] = useState(currentPeriod());
  const [depositAmount, setDepositAmount] = useState(0);
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [method, setMethod] = useState('UPI');
  const [reference, setReference] = useState('');
  const [paymentReason, setPaymentReason] = useState('');
  const [adjustmentAmount, setAdjustmentAmount] = useState(0);
  const [reason, setReason] = useState('');
  const requestedFlatId = Number(searchParams.get('flatId') ?? 0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const [ledger, receiptResponse] = await Promise.all([getLedger(), getReceipts()]);
      setStays(ledger.data.stays.filter(stay => stay.isCurrent));
      setReceipts(receiptResponse.data);
      setError('');
    } catch (caught) {
      setError(readApiMessage(caught, 'Rent and payment information could not be loaded.'));
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  useEffect(() => {
    if (requestedFlatId > 0) setFlatId(requestedFlatId);
    if (requestedFlatId > 0) {
      window.requestAnimationFrame(() => paymentFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    }
  }, [requestedFlatId]);

  const selectedStay = stays.find(stay => stay.flatId === flatId);

  const runAction = async (action: () => Promise<{ data: { message?: string } }>, fallback: string) => {
    setBusy(true);
    try {
      const { data } = await action();
      setFeedback({ tone: 'success', title: 'Saved', message: data.message || 'The ledger was updated.' });
      await load();
    } catch (caught) {
      setFeedback({ tone: 'error', title: 'Could not save', message: readApiMessage(caught, fallback) });
    } finally {
      setBusy(false);
    }
  };

  const reject = (message: string) => {
    setFeedback({ tone: 'error', title: 'Could not save', message });
  };

  const submitRent = (event: FormEvent) => {
    event.preventDefault();
    if (!PERIOD_PATTERN.test(period)) {
      reject('Enter the rent period as YYYY-MM.');
      return;
    }
    void runAction(() => runRent(period), 'Rent run failed.');
  };

  const submitDeposit = (event: FormEvent) => {
    event.preventDefault();
    if (!isPositiveAmount(depositAmount)) {
      reject('Enter a deposit amount greater than zero.');
      return;
    }
    void runAction(() => recordDeposit(flatId, depositAmount, localToday()), 'Deposit could not be recorded.');
  };

  const submitPayment = (event: FormEvent) => {
    event.preventDefault();
    if (!isPositiveAmount(paymentAmount)) {
      reject('Enter a payment amount greater than zero.');
      return;
    }
    if (!reference.trim()) {
      reject('Enter the office receipt number.');
      return;
    }
    void runAction(
      () => recordPayment({
        flatId,
        amount: paymentAmount,
        date: localToday(),
        method,
        reference: reference.trim(),
        reason: paymentReason,
      }),
      'The payment could not be recorded.',
    );
  };

  const submitAdjustment = (event: FormEvent) => {
    event.preventDefault();
    if (!isNonZeroAmount(adjustmentAmount)) {
      reject('Enter an adjustment amount other than zero.');
      return;
    }
    void runAction(() => recordAdjustment(flatId, adjustmentAmount, reason), 'Adjustment could not be recorded.');
  };

  return (
    <section className="occupancy-page">
      <header className="occupancy-heading">
        <span className="hero-icon"><AppIcon name="money" size={25} /></span>
        <div>
          <p className="eyebrow">OFFICE RECEIPTS</p>
          <h1>Rent and payments</h1>
          <p className="subheader">Run monthly charges and record money already received by the office. No card number is collected.</p>
        </div>
      </header>
      {error && <p className="error" role="alert">{error}</p>}

      <section className="card occupancy-application">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="calendar" /></span>
          <div><h2>Monthly rent run</h2><p className="subheader">One charge per occupied flat. A second run for the same month adds nothing.</p></div>
        </div>
        <form className="occupancy-direct-form" onSubmit={submitRent}>
          <label>Period<input type="month" value={period} onChange={event => setPeriod(event.target.value)} /></label>
          <button type="submit" disabled={busy}>Run rent</button>
        </form>
        <button type="button" className="secondary" disabled={busy} onClick={() => void runAction(() => runFees(), 'Late fees could not be posted.')}>Post late fees</button>
      </section>

      <section className="card occupancy-application">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="flat" /></span>
          <div>
            <h2>Occupied flat</h2>
            <p className="subheader">Choose the stay, then record deposit, payment, or an adjustment in its own section.</p>
          </div>
        </div>
        <label>Occupied flat
          <select value={flatId} onChange={event => setFlatId(Number(event.target.value))}>
            <option value={0}>Choose a flat</option>
            {stays.map(stay => <option key={stay.stayId} value={stay.flatId}>{stay.flatNumber} · {stay.tenantName}</option>)}
          </select>
        </label>
        {selectedStay && <p className="hint">Amount still owed on this stay: {currency.format(selectedStay.balance)}</p>}
      </section>

      <section className="card occupancy-application">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="money" /></span>
          <div>
            <h2>Deposit</h2>
            <p className="subheader">Record the security deposit collected after move-in. One deposit is allowed on a stay.</p>
          </div>
        </div>
        <form className="occupancy-direct-form" onSubmit={submitDeposit}>
          <label>Deposit amount<input type="number" value={depositAmount} onChange={event => setDepositAmount(Number(event.target.value))} /></label>
          <button type="submit" disabled={busy || flatId === 0}>Record deposit</button>
        </form>
      </section>

      <section className="card occupancy-application">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="money" /></span>
          <div>
            <h2>Payment</h2>
            <p className="subheader">Record rent or other money the office has already received. The payment key is created by the program.</p>
          </div>
        </div>
        <form ref={paymentFormRef} className="occupancy-direct-form" onSubmit={submitPayment}>
          <label>Payment amount<input type="number" value={paymentAmount} onChange={event => setPaymentAmount(Number(event.target.value))} /></label>
          <label>Method
            <select value={method} onChange={event => setMethod(event.target.value)}>
              {PAYMENT_METHODS.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}
            </select>
          </label>
          <label>Office receipt number<input value={reference} onChange={event => setReference(event.target.value)} /></label>
          <label className="occupancy-wide-field">Reason<input value={paymentReason} onChange={event => setPaymentReason(event.target.value)} /></label>
          <button type="submit" disabled={busy || flatId === 0}>Record payment</button>
        </form>
      </section>

      <section className="card occupancy-application">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="ledger" /></span>
          <div>
            <h2>Adjustment</h2>
            <p className="subheader">Correct a stay with a new line. Ledger lines are never edited, so a reason is required.</p>
          </div>
        </div>
        <form className="occupancy-direct-form" onSubmit={submitAdjustment}>
          <label>Adjustment amount<input type="number" value={adjustmentAmount} onChange={event => setAdjustmentAmount(Number(event.target.value))} /></label>
          <label className="occupancy-wide-field">Reason<textarea value={reason} onChange={event => setReason(event.target.value)} /></label>
          <button type="submit" disabled={busy || flatId === 0}>Record adjustment</button>
        </form>
      </section>

      <section className="card occupancy-list">
        <h2>Receipts</h2>
        {receipts.length === 0 ? <p className="empty-state">No receipts yet.</p>
          : <div className="table-scroll">
            <table className="users-table" aria-label="Payment receipts">
              <thead><tr><th>Receipt</th><th>Flat</th><th>Amount</th><th>Method</th><th>Office receipt number</th><th>Date</th></tr></thead>
              <tbody>{receipts.map(item => <tr key={item.id}>
                <td>{item.receiptNumber}</td>
                <td>{item.flatNumber}</td>
                <td>{currency.format(item.amount)}</td>
                <td>{paymentMethodLabel(item.method)}</td>
                <td>{item.reference}</td>
                <td>{item.paidOn}</td>
              </tr>)}</tbody>
            </table>
          </div>}
      </section>

      {feedback && <FeedbackModal title={feedback.title} message={feedback.message} tone={feedback.tone} onClose={() => setFeedback(null)} />}
    </section>
  );
};

export default PaymentsPage;
