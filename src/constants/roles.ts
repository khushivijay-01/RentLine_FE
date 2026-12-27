export const ROLE_NAMES = {
  OWNER: 'OWNER',
  MANAGER: 'MANAGER',
  TENANT: 'TENANT',
  GUARD: 'GUARD',
} as const;

export type RoleName = (typeof ROLE_NAMES)[keyof typeof ROLE_NAMES];

export const DASHBOARD_LABEL = 'Dashboard';

export const assignableRoles = (actorRole: string): RoleName[] => {
  if (actorRole === ROLE_NAMES.OWNER) {
    return [ROLE_NAMES.OWNER, ROLE_NAMES.MANAGER, ROLE_NAMES.TENANT, ROLE_NAMES.GUARD];
  }

  return [ROLE_NAMES.TENANT, ROLE_NAMES.GUARD];
};
