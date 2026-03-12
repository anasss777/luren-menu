export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: number | null;
  photo: string;
  is_phone_verified: number;
  address: string;
  auth_id: string;
  is_admin: boolean;
  is_chef: boolean;
  created_at: string;
};

export type CreateUser = {
  name: string;
  username: string;
  email: string;
  phone: number | null;
  address: string;
  password: string;
  confirmPassword: string;
  is_admin?: boolean;
  is_chef?: boolean;
};

export type CreateUserError = {
  name: string;
  username: string;
  email: string;
  phone: string;
  address: string;
  password: string;
  confirmPassword: string;
};

export type EditUser = {
  name: string;
  username: string;
  email: string;
  phone: number | null;
  address: string;
};

export type EditUserPayload = {
  name?: string;
  username?: string;
  email?: string;
  phone?: number;
  is_phone_verified?: number;
  address?: string;
};

export type EditUserError = {
  name: string;
  username: string;
  email: string;
  phone: string;
  address: string;
};
