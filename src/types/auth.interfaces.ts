export type SignInFormData = {
  email: string;
  password: string;
};

export type SignupFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
};

export type LoginResponse = {
  token: string;
  refreshToken: string;
  refreshTokenExpiry: string;
  userId: number;
  email: string;
  role: string;
};

export type ProfileView = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  roleId: number;
  roleName: string;
};

export type ProfileUpdate = {
  firstName: string;
  lastName: string;
  phone: string;
};

export type UserView = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  roleId: number;
  roleName: string;
  verified: boolean;
};

export type ApiMessage = {
  message: string;
};

export type RoleView = {
  id: number;
  name: string;
};
