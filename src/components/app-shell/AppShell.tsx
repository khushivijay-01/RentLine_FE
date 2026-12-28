import { FC } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAppSelector } from '../../redux/hooks';
import { ROLE_NAV } from '../../constants/navigation';
import { signOutUser } from '../../services/auth.service';
import logo from '../../assets/logo.png';
import AppIcon, { AppIconName } from '../icons/AppIcon';

const AppShell: FC = () => {
  const profile = useAppSelector(state => state.user.profile);
  const role = profile?.roleName ?? '';
  const links = ROLE_NAV[role] ?? [];
  const initials = `${profile?.firstName?.[0] ?? ''}${profile?.lastName?.[0] ?? ''}` || 'RL';

  return (
    <div className="app-shell">
      <aside className="side-nav">
        <img className="side-logo" src={logo} alt="RentLine" />
        <p className="side-role">{role}</p>
        <nav aria-label="Primary navigation">
          {links.map(link => (
            <NavLink key={link.path} to={link.path} className={navClassName}>
              <AppIcon name={navIconNames[link.label] ?? 'dashboard'} className="nav-icon" />
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>
        <button type="button" className="nav-logout" onClick={() => signOutUser()}>
          Logout
        </button>
      </aside>
      <div className="app-main">
        <header className="top-bar">
          <div className="topbar-account">
            <span className="profile-avatar" aria-hidden="true">{initials}</span>
            <div className="topbar-identity">
              <strong>{profile ? `${profile.firstName} ${profile.lastName}` : 'Signed in'}</strong>
              <span>{profile?.email}</span>
            </div>
            <span className="topbar-role">{role}</span>
          </div>
        </header>
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const navClassName = ({ isActive }: { isActive: boolean }) => {
  return isActive ? 'nav-link active' : 'nav-link';
};

const navIconNames: Record<string, AppIconName> = {
  Dashboard: 'dashboard',
  Building: 'building',
  Occupancy: 'occupancy',
  Ledger: 'ledger',
  Complaints: 'complaints',
  Approvals: 'approvals',
  Users: 'users',
  Roles: 'roles',
  Profile: 'profile',
  Settings: 'settings',
  'Apply for a flat': 'occupancy',
  'Move requests': 'approvals',
  Repairs: 'complaints',
  'Rent and payments': 'money',
  'My flat': 'flat',
  Guests: 'occupancy',
  Gate: 'approvals',
  'Approved visitors': 'approvals',
  'Visitor register': 'occupancy',
};

export default AppShell;
