import { ReactNode } from 'react';
import Dashboard from '../pages/dashboard/Dashboard';
import Profile from '../pages/profile/Profile';
import ProfileEdit from '../pages/profile/ProfileEdit';
import Users from '../pages/users/Users';
import Roles from '../pages/roles/Roles';
import Settings from '../pages/settings/Settings';
import ChangePassword from '../pages/settings/ChangePassword';
import FeaturePage from '../pages/feature/FeaturePage';
import OccupancyPage from '../pages/feature/OccupancyPage';
import ComplaintsPage from '../pages/feature/ComplaintsPage';
import BuildingPage from '../pages/building/BuildingPage';
import { ROLE_NAMES, RoleName } from '../constants/roles';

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
  { path: 'ledger', roles: [OWNER], element: <FeaturePage screen="ledgerOwner" /> },
  { path: 'complaints', roles: [OWNER, TENANT], element: <ComplaintsPage /> },
  { path: 'approvals', roles: [OWNER], element: <FeaturePage screen="approvals" /> },
  { path: 'move-requests', roles: [MANAGER], element: <FeaturePage screen="moveRequests" /> },
  { path: 'repairs', roles: [MANAGER], element: <FeaturePage screen="repairs" /> },
  { path: 'payments', roles: [MANAGER], element: <FeaturePage screen="payments" /> },
  { path: 'flat', roles: [TENANT], element: <FeaturePage screen="flat" /> },
  { path: 'statement', roles: [TENANT], element: <FeaturePage screen="statement" /> },
  { path: 'guests', roles: [TENANT], element: <FeaturePage screen="guests" /> },
  { path: 'gate', roles: [GUARD], element: <FeaturePage screen="gate" /> },
];
