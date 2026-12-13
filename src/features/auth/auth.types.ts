
export type UserRole = "admin" | "member";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface AuthSession {
  access_token: string;
  refresh_token: string;
  expires_at?: number;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresAt?: number;
}

export interface RegisterResponse {
  user: User;
  session: AuthSession | null;
  confirmationRequired: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
