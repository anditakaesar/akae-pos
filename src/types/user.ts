export interface User {
    id: string;
    email: string;
    role: string;
    branch: string;
}

export const UserFields : string[] = ['id', 'email', 'role', 'branch'];