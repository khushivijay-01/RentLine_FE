export const REACT_APP_API_URL: string = process.env.REACT_APP_API_URL ?? 'http://localhost:5080/api';

export const AUTH_API_ENDPOINTS = {
  SIGN_IN: '/login',
  AUTH: '/auth',
  REFRESH: '/auth/refresh',
  TRANSIENT: '/auth/transient',
  RESET: '/auth/password/reset',
  PASSWORD: '/auth/password',
  SIGN_UP: '/signup',
  VERIFY: '/verify',
  RESEND: '/verify/resend',
  LOGOUT: '/logout',
  INVITE_ACCEPT: '/invite/accept',
};

export const USER_API_ENDPOINTS = {
  USERS: '/users',
  PROFILE: '/profile',
  ROLES: '/roles',
  ROLE_CHANGE: '/role/change',
  INVITE: '/invite',
};

export const BUILDING_API_ENDPOINTS = {
  BUILDING: '/building',
  FLATS: '/building/flats',
  STAFF: '/building/staff',
  OVERVIEW: '/building/overview',
};

export const OCCUPANCY_API_ENDPOINTS = {
  OCCUPANCY: '/occupancy',
  REQUESTS: '/occupancy/requests',
  DIRECT_ASSIGN: '/occupancy/direct-assign',
  MOVE_OUT: '/occupancy/move-out',
};

export const LEDGER_API_ENDPOINTS = {
  LEDGER: '/ledger',
  STATEMENT: '/ledger/statement',
  DEPOSITS: '/ledger/deposits',
  RENT_RUN: '/ledger/rent-run',
  PAYMENTS: '/ledger/payments',
  ADJUSTMENTS: '/ledger/adjustments',
  FEES: '/ledger/fees',
  DEPOSIT_APPLICATION: '/ledger/deposit-application',
};

export const COMPLAINT_API_ENDPOINTS = {
  COMPLAINTS: '/complaints',
};

export const REPAIR_API_ENDPOINTS = {
  REPAIRS: '/repairs',
};

export const GATE_API_ENDPOINTS = {
  GATE: '/gate',
  GUESTS: '/gate/guests',
  APPROVED: '/gate/approved',
  CHECK_IN: '/gate/check-in',
};

export const VISITOR_API_ENDPOINTS = {
  VISITORS: '/visitors',
};

export const EMAIL_LOG_API_ENDPOINTS = {
  EMAIL_LOG: '/email-log',
};
