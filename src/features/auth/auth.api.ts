
import { api } from "@/lib/axios";
import type {
  ApiResponse,
  LoginResponse,
  RegisterResponse,
  UserRole,
} from "./auth.types";

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export const authApi = {
  async login(credentials: LoginCredentials) {
    const response = await api.post<ApiResponse<LoginResponse>>(
      "/auth/login",
      credentials,
    );

    return response.data.data;
  },

  async register(credentials: RegisterCredentials) {
    const response = await api.post<ApiResponse<RegisterResponse>>(
      "/auth/register",
      credentials,
    );

    return response.data.data;
  },
};
