import { ROUTE_PATHS } from './routePaths';
import { DASHBOARD_LABEL, ROLE_NAMES } from './roles';

export type NavItem = {
  label: string;
  path: string;
};

export const ROLE_NAV: Record<string, NavItem[]> = {
  [ROLE_NAMES.OWNER]: [
    { label: DASHBOARD_LABEL, path: ROUTE_PATHS.APP_DASHBOARD },
    { label: 'Building', path: ROUTE_PATHS.APP_BUILDING },
    { label: 'Occupancy', path: ROUTE_PATHS.APP_OCCUPANCY },
    { label: 'Ledger', path: ROUTE_PATHS.APP_LEDGER },
    { label: 'Complaints', path: ROUTE_PATHS.APP_COMPLAINTS },
    { label: 'Repairs', path: ROUTE_PATHS.APP_REPAIRS },
    { label: 'Approvals', path: ROUTE_PATHS.APP_APPROVALS },
    { label: 'Email notices', path: ROUTE_PATHS.APP_EMAIL_LOG },
    { label: 'Users', path: ROUTE_PATHS.APP_USERS },
    { label: 'Roles', path: ROUTE_PATHS.APP_ROLES },
    { label: 'Profile', path: ROUTE_PATHS.APP_PROFILE },
    { label: 'Settings', path: ROUTE_PATHS.APP_SETTINGS },
  ],
  [ROLE_NAMES.MANAGER]: [
    { label: DASHBOARD_LABEL, path: ROUTE_PATHS.APP_DASHBOARD },
    { label: 'Occupancy', path: ROUTE_PATHS.APP_OCCUPANCY },
    { label: 'Move requests', path: ROUTE_PATHS.APP_MOVE_REQUESTS },
    { label: 'Complaints', path: ROUTE_PATHS.APP_COMPLAINTS },
    { label: 'Ledger', path: ROUTE_PATHS.APP_LEDGER },
    { label: 'Repairs', path: ROUTE_PATHS.APP_REPAIRS },
    { label: 'Rent and payments', path: ROUTE_PATHS.APP_PAYMENTS },
    { label: 'Users', path: ROUTE_PATHS.APP_USERS },
    { label: 'Profile', path: ROUTE_PATHS.APP_PROFILE },
    { label: 'Settings', path: ROUTE_PATHS.APP_SETTINGS },
  ],
  [ROLE_NAMES.TENANT]: [
    { label: DASHBOARD_LABEL, path: ROUTE_PATHS.APP_DASHBOARD },
    { label: 'Apply for a flat', path: ROUTE_PATHS.APP_OCCUPANCY },
    { label: 'My flat', path: ROUTE_PATHS.APP_FLAT },
    { label: 'Complaints', path: ROUTE_PATHS.APP_COMPLAINTS },
    { label: 'Guests', path: ROUTE_PATHS.APP_GUESTS },
    { label: 'Profile', path: ROUTE_PATHS.APP_PROFILE },
    { label: 'Settings', path: ROUTE_PATHS.APP_SETTINGS },
  ],
  [ROLE_NAMES.GUARD]: [
    { label: DASHBOARD_LABEL, path: ROUTE_PATHS.APP_DASHBOARD },
    { label: 'Occupancy', path: ROUTE_PATHS.APP_OCCUPANCY },
    { label: 'Approved visitors', path: ROUTE_PATHS.APP_APPROVED_VISITORS },
    { label: 'Complaints', path: ROUTE_PATHS.APP_COMPLAINTS },
    { label: 'Gate', path: ROUTE_PATHS.APP_GATE },
    { label: 'Visitor register', path: ROUTE_PATHS.APP_VISITOR_REGISTER },
    { label: 'Profile', path: ROUTE_PATHS.APP_PROFILE },
    { label: 'Settings', path: ROUTE_PATHS.APP_SETTINGS },
  ],
};
