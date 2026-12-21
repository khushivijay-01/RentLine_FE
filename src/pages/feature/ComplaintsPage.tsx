import { useAppSelector } from '../../redux/hooks';
import { ROLE_NAMES } from '../../constants/roles';
import FeaturePage from './FeaturePage';

const complaintsScreenByRole: Record<string, 'complaintsTenant' | 'complaintsOwner'> = {
  [ROLE_NAMES.TENANT]: 'complaintsTenant',
  [ROLE_NAMES.OWNER]: 'complaintsOwner',
};

const ComplaintsPage = (): JSX.Element => {
  const role = useAppSelector(state => state.user.profile?.roleName) ?? ROLE_NAMES.OWNER;
  return <FeaturePage screen={complaintsScreenByRole[role] ?? 'complaintsOwner'} />;
};

export default ComplaintsPage;
