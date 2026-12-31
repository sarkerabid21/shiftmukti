import type { CurrentUser } from "@/contracts";

export interface AuthSession {
  user: CurrentUser;
  expiresAt: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthState {
  user: CurrentUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface AuthProvider {
  getCurrentUser(): Promise<CurrentUser | null>;
  signIn(input: LoginInput): Promise<AuthSession>;
  signOut(): Promise<void>;
}