import { useAppSelector } from '../../redux/hooks';
import { ROLE_NAMES } from '../../constants/roles';
import FeaturePage from './FeaturePage';

const occupancyScreenByRole: Record<string, 'occupancyOwner' | 'occupancyManager' | 'occupancyGuard'> = {
  [ROLE_NAMES.OWNER]: 'occupancyOwner',
  [ROLE_NAMES.MANAGER]: 'occupancyManager',
  [ROLE_NAMES.GUARD]: 'occupancyGuard',
};

const OccupancyPage = (): JSX.Element => {
  const role = useAppSelector(state => state.user.profile?.roleName) ?? ROLE_NAMES.OWNER;
  return <FeaturePage screen={occupancyScreenByRole[role] ?? 'occupancyOwner'} />;
};

export default OccupancyPage;
