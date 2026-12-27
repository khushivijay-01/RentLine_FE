import { Link } from 'react-router-dom';
import { useAppSelector } from '../../redux/hooks';
import { ROUTE_PATHS } from '../../constants/routePaths';

const Profile = (): JSX.Element => {
  const profile = useAppSelector(state => state.user.profile);

  return (
    <section className="card">
      <div className="card-title-row">
        <h1>Profile</h1>
        <Link className="button" to={ROUTE_PATHS.APP_PROFILE_EDIT}>
          Edit profile
        </Link>
      </div>
      <dl className="profile-grid">
        <div>
          <dt>First name</dt>
          <dd>{profile?.firstName}</dd>
        </div>
        <div>
          <dt>Last name</dt>
          <dd>{profile?.lastName}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>{profile?.email}</dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>{profile?.phone}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{profile?.roleName}</dd>
        </div>
      </dl>
    </section>
  );
};

export default Profile;
