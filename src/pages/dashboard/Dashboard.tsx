import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBuildingData, getBuildingOverview } from '../../api/buildingApi';
import { getStatement } from '../../api/ledgerApi';
import AppIcon, { AppIconName } from '../../components/icons/AppIcon';
import { FEE_TYPE_PERCENT } from '../../constants/building';
import { ROLE_FEATURES } from '../../constants/common';
import { ROLE_NAV } from '../../constants/navigation';
import { ROLE_NAMES, DASHBOARD_LABEL } from '../../constants/roles';
import { ROUTE_PATHS } from '../../constants/routePaths';
import { useAppSelector } from '../../redux/hooks';
import { BuildingData, BuildingOverview } from '../../types/building.interfaces';
import { readApiMessage } from '../../utils/apiError';
import BuildingContacts from '../building/BuildingContacts';

const emptyFilters = { search: '', createdFrom: '', createdTo: '', sort: 'number' };
const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

const featureIcons: Record<string, AppIconName> = {
  Building: 'building',
  Occupancy: 'occupancy',
  Ledger: 'money',
  Complaints: 'complaints',
  Approvals: 'approvals',
  Users: 'users',
  Roles: 'roles',
  Profile: 'profile',
  Settings: 'settings',
  'Move requests': 'approvals',
  Repairs: 'complaints',
  'Rent and payments': 'money',
  'My flat': 'flat',
  Guests: 'occupancy',
  Gate: 'approvals',
  'Approved visitors': 'approvals',
  'Visitor register': 'occupancy',
  'Email notices': 'complaints',
};

const Dashboard = (): JSX.Element => {
  const profile = useAppSelector(state => state.user.profile);
  const role = profile?.roleName || '';
  const features = ROLE_FEATURES[role] ?? [];
  const links = (ROLE_NAV[role] ?? []).filter(link => link.label !== DASHBOARD_LABEL);
  const [buildingData, setBuildingData] = useState<BuildingData | null>(null);
  const [overview, setOverview] = useState<BuildingOverview | null>(null);
  const [tenantDueDay, setTenantDueDay] = useState<number | null>(null);
  const [buildingLoading, setBuildingLoading] = useState(false);
  const [buildingError, setBuildingError] = useState('');

  useEffect(() => {
    if (!role) return;
    let active = true;
    setBuildingLoading(true);
    const loadOwnerBuilding = role === ROLE_NAMES.OWNER
      ? getBuildingData(emptyFilters).then(({ data }) => { if (active) setBuildingData(data); })
      : Promise.resolve();
    const loadTenantStay = role === ROLE_NAMES.TENANT
      ? getStatement().then(({ data }) => { if (active) setTenantDueDay(data.dueDay || null); }).catch(() => { if (active) setTenantDueDay(null); })
      : Promise.resolve();
    Promise.all([
      loadOwnerBuilding,
      loadTenantStay,
      getBuildingOverview().then(({ data }) => { if (active) setOverview(data); }),
    ])
      .catch(caught => { if (active) setBuildingError(readApiMessage(caught, 'Building information could not be loaded.')); })
      .finally(() => { if (active) setBuildingLoading(false); });
    return () => { active = false; };
  }, [role]);

  const building = buildingData?.building;
  const feeRule = building
    ? building.feeType === FEE_TYPE_PERCENT
      ? `${building.feeAmount}%`
      : currency.format(building.feeAmount)
    : '';

  return (
    <section className="dashboard-page">
      <header className="dashboard-hero">
        <div className="dashboard-hero-copy">
          <span className="hero-icon"><AppIcon name="dashboard" size={25} /></span>
          <div>
            <p className="eyebrow">Your RentLine workspace</p>
            <h1>Welcome back, {profile?.firstName || 'there'}</h1>
            <p className="subheader">Here is a quick overview of your property management workspace.</p>
          </div>
        </div>
        <span className="hero-role">{role}</span>
      </header>

      {overview && <BuildingContacts contacts={overview.contacts} />}

      {role === ROLE_NAMES.OWNER && <section className="card dashboard-building">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="building" /></span>
          <div><h2>Building overview</h2><p className="subheader">Key information for your property.</p></div>
          <Link className="button secondary dashboard-manage-link" to={ROUTE_PATHS.APP_BUILDING}>Manage building</Link>
        </div>
        {buildingLoading ? <p className="page-status">Loading building information…</p>
          : buildingError ? <p className="error" role="alert">{buildingError}</p>
            : building ? <>
              <div className="building-summary-name">
                <strong>{building.name}</strong>
                <span><AppIcon name="clock" size={16} /> Each tenant is due one month after move-in · {building.graceDays} grace days</span>
              </div>
              <div className="building-stats-grid">
                <article className="building-stat">
                  <span className="stat-icon"><AppIcon name="flat" /></span>
                  <span className="stat-label">Total flats</span>
                  <strong>{buildingData?.flatCount ?? 0}</strong>
                </article>
                <article className="building-stat">
                  <span className="stat-icon"><AppIcon name="calendar" /></span>
                  <span className="stat-label">Rent due date</span>
                  <strong>Move-in day<small> one month later, then monthly</small></strong>
                </article>
                <article className="building-stat">
                  <span className="stat-icon"><AppIcon name="clock" /></span>
                  <span className="stat-label">Grace period</span>
                  <strong>{building.graceDays}<small> days</small></strong>
                </article>
                <article className="building-stat">
                  <span className="stat-icon"><AppIcon name="money" /></span>
                  <span className="stat-label">Late-fee rule</span>
                  <strong>{feeRule}</strong>
                </article>
              </div>
              <p className="dashboard-numbering-note">
                Flat numbering: Ground floor G-001; 1st floor A-101; 2nd floor B-201.
              </p>
              <p className="dashboard-disclaimer">Late-fee settings are saved. The manager or owner posts fees after the grace period.</p>
            </> : <div className="building-summary-empty">
              <div><h3>No building added yet</h3><p>Create your building and add flats to see its overview here.</p></div>
              <Link className="button" to={ROUTE_PATHS.APP_BUILDING}>Set up building</Link>
            </div>}
      </section>}

      {role !== ROLE_NAMES.OWNER && <section className="card dashboard-building">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="building" /></span>
          <div><h2>Building rent rules</h2><p className="subheader">Move-in due dates, grace period, and who to contact.</p></div>
        </div>
        {buildingLoading ? <p className="page-status">Loading building information…</p>
          : buildingError ? <p className="error" role="alert">{buildingError}</p>
            : overview ? <>
              <div className="building-summary-name">
                <strong>{overview.name}</strong>
                <span><AppIcon name="clock" size={16} /> {role === ROLE_NAMES.TENANT && tenantDueDay
                  ? `Your rent is due on day ${tenantDueDay}`
                  : 'Each tenant is due one month after move-in'} · {overview.graceDays} grace days</span>
              </div>
              <div className="building-stats-grid">
                <article className="building-stat">
                  <span className="stat-icon"><AppIcon name="calendar" /></span>
                  <span className="stat-label">Rent due day</span>
                  <strong>{role === ROLE_NAMES.TENANT && tenantDueDay
                    ? <>{tenantDueDay}<small> of each month after the first month</small></>
                    : <>Move-in day<small> one month later, then monthly</small></>}</strong>
                </article>
                <article className="building-stat">
                  <span className="stat-icon"><AppIcon name="clock" /></span>
                  <span className="stat-label">Grace period</span>
                  <strong>{overview.graceDays}<small> days</small></strong>
                </article>
                {role !== ROLE_NAMES.GUARD && overview.feeAmount != null && <article className="building-stat">
                  <span className="stat-icon"><AppIcon name="money" /></span>
                  <span className="stat-label">Late-fee rule</span>
                  <strong>{overview.feeType === FEE_TYPE_PERCENT ? `${overview.feeAmount}%` : currency.format(overview.feeAmount)}</strong>
                </article>}
              </div>
              {role === ROLE_NAMES.TENANT && <p className="hint">The first rent is due one month after move-in, then on that same day each month. Pay at the office by the due date. After grace, the program can post the late fee. Open My flat to see remaining rent and status.</p>}
            </> : <p className="empty-state">The building is not set up yet.</p>}
      </section>}

      <section className="card dashboard-shortcuts">
        <div className="dashboard-section-heading">
          <span className="section-icon"><AppIcon name="list" /></span>
          <div><h2>Quick access</h2><p className="subheader">Open the tools available for your role.</p></div>
        </div>
        <div className="feature-grid">
          {links.map(link => (
            <Link key={link.path} className="feature-tile" to={link.path}>
              <span className="feature-icon"><AppIcon name={featureIcons[link.label] ?? 'dashboard'} /></span>
              <span>{link.label}</span>
              <span className="feature-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
        {features.length > 0 && <ul className="feature-list">{features.map(feature => <li key={feature}>{feature}</li>)}</ul>}
      </section>
    </section>
  );
};

export default Dashboard;
