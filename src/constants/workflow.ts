export const COMPLAINT_CATEGORIES = ['MAINTENANCE', 'NOISE', 'SECURITY', 'CLEANLINESS', 'OTHER'] as const;
export const COMPLAINT_STATUS_OPEN = 'OPEN';
export const COMPLAINT_STATUS_LINKED = 'LINKED';
export const COMPLAINT_STATUS_IN_PROGRESS = 'IN_PROGRESS';
export const COMPLAINT_STATUS_CLOSED = 'CLOSED';
export const REPAIR_STATUS_REQUESTED = 'REQUESTED';
export const REPAIR_STATUS_ASSIGNED = 'ASSIGNED';
export const REPAIR_STATUS_SCHEDULED = 'SCHEDULED';
export const REPAIR_STATUS_IN_PROGRESS = 'IN_PROGRESS';
export const REPAIR_STATUS_COMPLETED = 'COMPLETED';
export const REPAIR_STATUS_CONFIRMED = 'CONFIRMED';
export const REPAIR_ASSIGNABLE_STATUSES = [REPAIR_STATUS_REQUESTED, REPAIR_STATUS_ASSIGNED, REPAIR_STATUS_SCHEDULED] as const;
export const GATE_KIND_GUEST = 'GUEST';
export const GATE_KIND_WORKER = 'WORKER';
export const GATE_DIRECTION_IN = 'IN';
export const GATE_DIRECTION_OUT = 'OUT';
export const GATE_STATUS_OUTDATED = 'Outdated';
export const GATE_STATUS_UPCOMING = 'Upcoming';
export const MOVE_OUT_PENDING = 'PENDING';
export const LEDGER_TYPE_DEPOSIT_COLLECTED = 'DEPOSIT_COLLECTED';
export const LEDGER_TYPE_DEPOSIT_APPLIED = 'DEPOSIT_APPLIED';
export const EMAIL_RESULT_SENT = 'SENT';
export const EMAIL_RESULT_FAILED = 'FAILED';
export const PAYMENT_METHODS = [
  { value: 'CASH', label: 'Cash' },
  { value: 'UPI', label: 'UPI' },
  { value: 'DEBIT_CARD', label: 'Debit card' },
  { value: 'CREDIT_CARD', label: 'Credit card' },
  { value: 'OTHER', label: 'Other' },
] as const;
