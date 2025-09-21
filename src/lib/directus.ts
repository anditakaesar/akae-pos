import { createDirectus, rest, authentication, readMe, readItems } from "@directus/sdk";
import { User, UserFields, LoginResponse } from "@/types/user";

if (!process.env.NEXT_PUBLIC_DIRECTUS_URL) {
  throw new Error('NEXT_PUBLIC_DIRECTUS_URL environment variable is not set');
}

const directus = createDirectus(process.env.NEXT_PUBLIC_DIRECTUS_URL)
  .with(authentication('json'))
  .with(rest());

export async function login(email: string, password: string): Promise<LoginResponse> {
  await directus.login({
    email,
    password,
  });

  const token = await directus.getToken();
  const user = await directus.request(
    readMe({
      fields: UserFields,
    })
  ) as LoginResponse;

  user.token = token!;

  return user;
}

export async function logout() {
  try {
    await directus.logout();
  } catch (error) {
    console.error('Logout API error:', error);
  } finally {
    directus.setToken(null);
  }
}

export async function fetchStocksByBranch(branchId: string) {
  return await directus.request(
    readItems('branch_stock', {
      filter: {
        branch: { _eq: branchId }
      },
      fields: [
        'quantity',
        { product: ['id', 'name', 'price'] },
      ]
    })
  );
}

export async function getCurrentUser(): Promise<User> {
  return await directus.request(
    readMe({
      fields: UserFields,
    })
  ) as User;
}

export { directus }