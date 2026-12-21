import { Link } from 'react-router-dom';
import { useAppSelector } from '../../redux/hooks';
import { ROLE_FEATURES } from '../../constants/common';
import { ROLE_NAV } from '../../constants/navigation';
import { DASHBOARD_LABEL } from '../../constants/roles';

const Dashboard = (): JSX.Element => {
  const profile = useAppSelector(state => state.user.profile);
  const role = profile?.roleName || '';
  const features = ROLE_FEATURES[role] ?? [];
  const links = (ROLE_NAV[role] ?? []).filter(link => link.label !== DASHBOARD_LABEL);

  return (
    <section className="card">
      <h1>
        {profile ? `${profile.firstName} ${profile.lastName}` : 'Dashboard'} · {role}
      </h1>
      <p className="subheader">These are the features for this role. Open a screen from the left navigation.</p>
      <div className="feature-grid">
        {links.map(link => (
          <Link key={link.path} className="feature-tile" to={link.path}>
            {link.label}
          </Link>
        ))}
      </div>
      <ul className="feature-list">
        {features.map(feature => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    </section>
  );
};

export default Dashboard;
