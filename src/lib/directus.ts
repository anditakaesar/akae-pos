import { createDirectus, rest, authentication, readMe, readItems } from "@directus/sdk";
import { User } from "@/types/user";

if (!process.env.NEXT_PUBLIC_DIRECTUS_URL) {
    throw new Error('NEXT_PUBLIC_DIRECTUS_URL environment variable is not set');
}

const directus = createDirectus(process.env.NEXT_PUBLIC_DIRECTUS_URL)
    .with(authentication('json'))
    .with(rest());

export async function login(email: string, password: string): Promise<User> {
    await directus.login({
        email,
        password,
    });

    const token = await directus.getToken();

    if (token) {
        localStorage.setItem('directus_token', token)
    }

    const user = await directus.request(
        readMe({
            fields: ['id', 'email', 'role', 'branch'],
        })
    ) as User;

    return user;
}

export function restoreToken() {
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('directus_token');
        if (token) {
            directus.setToken(token);
        }
    }
}

export async function logout() {
    try {
        await directus.logout();
    } catch (error) {
        console.error('Logout API error:', error);
    } finally {
        // Always clear the token regardless of API success
        if (typeof window !== 'undefined') {
            localStorage.removeItem('directus_token');
            // Clear the token from directus instance
            directus.setToken(null);
        }
    }
}

export async function fetchStocksByBranch(branchId: string) {
    return await directus.request(
        readItems('branch_stock', {
            filter: {
                branch: { _eq: branchId}
            },
            fields: [
                'quantity',
                { product: [ 'id', 'name', 'price']},
            ]
        })
    );
}

export async function getCurrentUser(): Promise<User>  {
    return await directus.request(
        readMe({
            fields: ['id', 'email', 'role', 'branch'],
        })
    ) as User;
}

export { directus }