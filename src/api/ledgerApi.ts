import { LEDGER_API_ENDPOINTS } from '../constants/apiEndpoints';
import { LedgerData, PaymentReceipt, StayAccount } from '../types/workflow.interfaces';
import { appAxios } from './httpCommon/axiosInstances';

export const getLedger = () => appAxios.get<LedgerData>(LEDGER_API_ENDPOINTS.LEDGER);
export const getStatement = (params?: { stayId?: number; flatId?: number; flat?: string }) =>
  appAxios.get<StayAccount>(LEDGER_API_ENDPOINTS.STATEMENT, { params });
export const getReceipts = () => appAxios.get<PaymentReceipt[]>(LEDGER_API_ENDPOINTS.PAYMENTS);
export const recordDeposit = (flatId: number, amount: number, date: string) =>
  appAxios.post(LEDGER_API_ENDPOINTS.DEPOSITS, { flatId, amount, date });
export const runRent = (period: string) => appAxios.post(LEDGER_API_ENDPOINTS.RENT_RUN, { period });
export const recordPayment = (request: {
  flatId: number;
  amount: number;
  date: string;
  method: string;
  reference: string;
  reason: string;
}) => appAxios.post<PaymentReceipt>(LEDGER_API_ENDPOINTS.PAYMENTS, request);
export const recordAdjustment = (flatId: number, amount: number, reason: string) =>
  appAxios.post(LEDGER_API_ENDPOINTS.ADJUSTMENTS, { flatId, amount, reason });
export const runFees = () => appAxios.post(LEDGER_API_ENDPOINTS.FEES, {});
export const applyDeposit = (stayId: number) => appAxios.post(LEDGER_API_ENDPOINTS.DEPOSIT_APPLICATION, { stayId });
