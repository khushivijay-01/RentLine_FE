import { USER_API_ENDPOINTS } from '../constants/apiEndpoints';
import { ProfileUpdate, ProfileView, RoleView, UserView } from '../types/auth.interfaces';
import { appAxios } from './httpCommon/axiosInstances';

export const getProfile = () => {
  return appAxios.get<ProfileView>(USER_API_ENDPOINTS.PROFILE);
};

export const updateProfile = (profile: ProfileUpdate) => {
  return appAxios.put(USER_API_ENDPOINTS.PROFILE, profile);
};

export const getUsers = () => {
  return appAxios.get<UserView[]>(USER_API_ENDPOINTS.USERS);
};

export const changeRole = (email: string, role: string) => {
  return appAxios.post(USER_API_ENDPOINTS.ROLE_CHANGE, { email, role });
};

export const inviteUser = (invite: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
}) => {
  return appAxios.post(USER_API_ENDPOINTS.INVITE, invite);
};

export const getRoles = () => {
  return appAxios.get<RoleView[]>(USER_API_ENDPOINTS.ROLES);
};

export const deleteUser = (emailOrId: string) => {
  return appAxios.delete(`${USER_API_ENDPOINTS.USERS}?${deleteQuery(emailOrId)}`);
};

const userIdPattern = /^\d+$/;

const deleteQuery = (emailOrId: string) => {
  if (userIdPattern.test(emailOrId)) {
    return `id=${emailOrId}`;
  }

  return `email=${encodeURIComponent(emailOrId)}`;
};
