export interface User {
    id: string;
    email: string;
    role: string;
    branch: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export const UserFields : string[] = ['id', 'email', 'role', 'branch'];