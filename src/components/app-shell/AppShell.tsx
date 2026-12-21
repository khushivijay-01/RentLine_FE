import { FC } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAppSelector } from '../../redux/hooks';
import { ROLE_NAV } from '../../constants/navigation';
import { signOutUser } from '../../services/auth.service';
import logo from '../../assets/logo.png';

const AppShell: FC = () => {
  const profile = useAppSelector(state => state.user.profile);
  const role = profile?.roleName ?? '';
  const links = ROLE_NAV[role] ?? [];

  return (
    <div className="app-shell">
      <aside className="side-nav">
        <img className="side-logo" src={logo} alt="RentLine" />
        <p className="side-role">{role}</p>
        <nav>
          {links.map(link => (
            <NavLink key={link.path} to={link.path} className={navClassName}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button type="button" className="nav-logout" onClick={() => signOutUser()}>
          Logout
        </button>
      </aside>
      <div className="app-main">
        <header className="top-bar">
          <div>
            <strong>{profile ? `${profile.firstName} ${profile.lastName}` : 'Signed in'}</strong>
            <span>{profile?.email}</span>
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

export default AppShell;
