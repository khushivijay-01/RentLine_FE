import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import Dashboard from '../pages/dashboard/Dashboard';
import Profile from '../pages/profile/Profile';
import ProfileEdit from '../pages/profile/ProfileEdit';
import Users from '../pages/users/Users';
import Roles from '../pages/roles/Roles';
import Settings from '../pages/settings/Settings';
import ChangePassword from '../pages/settings/ChangePassword';
import OccupancyPage from '../pages/feature/OccupancyPage';
import ComplaintsPage from '../pages/feature/ComplaintsPage';
import LedgerPage from '../pages/feature/LedgerPage';
import PaymentsPage from '../pages/feature/PaymentsPage';
import StatementPage from '../pages/feature/StatementPage';
import RepairsPage from '../pages/feature/RepairsPage';
import GuestsPage from '../pages/feature/GuestsPage';
import GatePage from '../pages/feature/GatePage';
import ApprovedVisitorsPage from '../pages/feature/ApprovedVisitorsPage';
import VisitorRegisterPage from '../pages/feature/VisitorRegisterPage';
import ApprovalsPage from '../pages/feature/ApprovalsPage';
import MoveRequestsPage from '../pages/feature/MoveRequestsPage';
import EmailLogPage from '../pages/feature/EmailLogPage';
import BuildingPage from '../pages/building/BuildingPage';
import { ROLE_NAMES, RoleName } from '../constants/roles';
import { ROUTE_PATHS } from '../constants/routePaths';

export type ProtectedRoute = {
  path: string;
  roles?: RoleName[];
  element: ReactNode;
};

const { OWNER, MANAGER, TENANT, GUARD } = ROLE_NAMES;

export const protectedRoutes: ProtectedRoute[] = [
  { path: 'dashboard', element: <Dashboard /> },
  { path: 'profile', element: <Profile /> },
  { path: 'profile/edit', element: <ProfileEdit /> },
  { path: 'settings', element: <Settings /> },
  { path: 'settings/password', element: <ChangePassword /> },
  { path: 'users', roles: [OWNER, MANAGER], element: <Users /> },
  { path: 'roles', roles: [OWNER], element: <Roles /> },
  { path: 'building', roles: [OWNER], element: <BuildingPage /> },
  { path: 'occupancy', roles: [OWNER, MANAGER, TENANT, GUARD], element: <OccupancyPage /> },
  { path: 'ledger', roles: [OWNER, MANAGER], element: <LedgerPage /> },
  { path: 'complaints', roles: [OWNER, TENANT, MANAGER, GUARD], element: <ComplaintsPage /> },
  { path: 'approvals', roles: [OWNER], element: <ApprovalsPage /> },
  { path: 'move-requests', roles: [MANAGER], element: <MoveRequestsPage /> },
  { path: 'repairs', roles: [OWNER, MANAGER], element: <RepairsPage /> },
  { path: 'email-log', roles: [OWNER], element: <EmailLogPage /> },
  { path: 'payments', roles: [MANAGER], element: <PaymentsPage /> },
  { path: 'flat', roles: [TENANT], element: <StatementPage title="My flat" summary="See your own flat, amount, late fee, how you paid, and stay lines in time order, including a previous stay." /> },
  { path: 'statement', roles: [TENANT], element: <Navigate to={ROUTE_PATHS.APP_FLAT} replace /> },
  { path: 'guests', roles: [TENANT], element: <GuestsPage /> },
  { path: 'gate', roles: [GUARD], element: <GatePage /> },
  { path: 'approved-visitors', roles: [GUARD], element: <ApprovedVisitorsPage /> },
  { path: 'visitor-register', roles: [GUARD], element: <VisitorRegisterPage /> },
];
