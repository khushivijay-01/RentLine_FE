export type LedgerLine = {
  id: number;
  stayId: number;
  flatNumber: string;
  tenantName: string;
  type: string;
  amount: number;
  period?: string;
  reason?: string;
  postedAt: string;
};

export type RentChargeStatus = 'UPCOMING' | 'DUE' | 'GRACE_PERIOD' | 'OVERDUE' | 'PAID';

export type RentCharge = {
  chargeLineId: number;
  period: string;
  chargedAmount: number;
  amountRemaining: number;
  dueDate: string;
  graceEndsOn: string;
  status: RentChargeStatus;
};

export type StayAccount = {
  stayId: number;
  flatId: number;
  flatNumber: string;
  floor: string;
  tenantName: string;
  tenantEmail: string;
  isCurrent: boolean;
  moveIn: string;
  monthlyRent: number;
  balance: number;
  lateFee: number;
  lastPaymentMethod?: string;
  lastPaymentDate?: string;
  dueDay: number;
  graceDays: number;
  feeType: string;
  feeAmount: number;
  rentCharges: RentCharge[];
  lines: LedgerLine[];
};

export type LedgerData = {
  stays: StayAccount[];
  lines: LedgerLine[];
};

export type PaymentReceipt = {
  id: number;
  receiptNumber: string;
  flatNumber: string;
  amount: number;
  method: string;
  reference: string;
  paidOn: string;
  remainingBalance: number;
  message: string;
};

export type Complaint = {
  id: number;
  complaintNumber: string;
  flatId: number;
  flatNumber: string;
  tenantName: string;
  category: string;
  description: string;
  status: string;
  repairStatus?: string;
  linkedComplaintId?: number;
  submittedAt: string;
  modifiedAt: string;
};

export type Repair = {
  id: number;
  flatId: number;
  complaintNumber: string;
  flatNumber: string;
  tenantName: string;
  category: string;
  status: string;
  workerName?: string;
  workerPhone?: string;
  scheduledAt?: string;
};

export type GuestApproval = {
  id: number;
  flatNumber: string;
  guestName: string;
  phone: string;
  date: string;
};

export type GateEntry = {
  id: number;
  flatNumber: string;
  personName: string;
  kind: string;
  direction: string;
  enteredAt: string;
  guardName: string;
};

export type GateData = {
  entries: GateEntry[];
  recentCheckIns: GateEntry[];
};

export type ApprovedVisitor = {
  id: number;
  kind: string;
  name: string;
  phone: string;
  flatNumber: string;
  date: string;
  inside: boolean;
  status: string;
  canCheckIn: boolean;
  canCheckOut: boolean;
};

export type VisitorLog = {
  id: number;
  personName: string;
  phone: string;
  checkedInAt: string;
  checkedOutAt: string;
  guardName: string;
};

export type EmailNotice = {
  id: number;
  recipientRole: string;
  recipientEmail: string;
  subject: string;
  result: string;
  sentAt: string;
  relatedId?: number;
};

export type MoveOutRequest = {
  requestId: number;
  flatId: number;
  flatNumber: string;
  floor: string;
  tenantName: string;
  tenantEmail: string;
  requestedByEmail: string;
  status: string;
  moveDate?: string;
  damageAmount?: string;
  decisionNote?: string;
  createdAt: string;
};
