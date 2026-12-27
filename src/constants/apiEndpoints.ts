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
};

export const OCCUPANCY_API_ENDPOINTS = {
  OCCUPANCY: '/occupancy',
  REQUESTS: '/occupancy/requests',
  DIRECT_ASSIGN: '/occupancy/direct-assign',
};
