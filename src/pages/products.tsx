import { useEffect, useState } from "react";
import { getBranchProducts } from "@/lib/products";
import AuthLayout from "@/components/AuthLayout";

export default function ProductsPage() {
    const [products, setProducts] = useState<any[]>([]);

    useEffect(() => {
        getBranchProducts().then(setProducts).catch(console.error);
    }, []);

    return (
        <AuthLayout>
            <div>
                <h1>Branch Products</h1>
                <ul>
                    {products.map((s: any) => (
                        <li key={s.product.id}>
                            {s.product.name} - {s.quantity} pcs - Rp{s.product.price}
                        </li>
                    ))}
                </ul>
            </div>
        </AuthLayout>
    )
}