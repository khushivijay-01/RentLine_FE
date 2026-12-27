import { Link } from 'react-router-dom';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { signOutUser } from '../../services/auth.service';

const Settings = (): JSX.Element => {
  return (
    <section className="card">
      <h1>Settings</h1>
      <p className="subheader">Update the account password or sign out of RentLine.</p>
      <div className="settings-actions">
        <Link className="button" to={ROUTE_PATHS.APP_SETTINGS_PASSWORD}>
          Change password
        </Link>
        <button type="button" className="secondary" onClick={() => signOutUser()}>
          Logout
        </button>
      </div>
    </section>
  );
};

export default Settings;
