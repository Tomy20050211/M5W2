export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role?: string;
  createdAt?: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface NewUserData {
  name: string;
  email: string;
  password: string;
  role?: string;
  createdAt?: number;
}
