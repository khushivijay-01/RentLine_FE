import { FC, ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../../redux/hooks';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { ROLE_NAMES, RoleName } from '../../constants/roles';

type RoleRouteProps = {
  allow: RoleName[];
  children: ReactNode;
};

const RoleRoute: FC<RoleRouteProps> = ({ allow, children }) => {
  const role = useAppSelector(state => state.user.profile?.roleName);

  if (!role) {
    return <p className="page-status">Loading...</p>;
  }

  if (!isRoleName(role) || !allow.includes(role)) {
    return <Navigate to={ROUTE_PATHS.APP_DASHBOARD} replace />;
  }

  return <>{children}</>;
};

const isRoleName = (role: string): role is RoleName => {
  return Object.values(ROLE_NAMES).includes(role as RoleName);
};

export default RoleRoute;
