import { directus, fetchStocksByBranch } from '@/lib/directus';
import { readMe } from '@directus/sdk';

export async function getBranchProducts(): Promise<any[]> {
    // get logged in user
    const me = await directus.request(
        readMe({
            fields: ['id', 'email', 'role', 'branch'],
        })
    );

    if (!me.branch) {
        throw new Error('User does not have a branch assigned');
    }

    // fetch stock
    const stock = await fetchStocksByBranch(me.branch);

    // Ensure the result is always an array
    if (Array.isArray(stock)) {
        return stock;
    }
    if (stock == null) {
        return [];
    }
    return [stock];
}