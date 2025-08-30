import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { restoreToken } from '@/lib/directus';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const checkAuth = () => {
            restoreToken();
            const token = localStorage.getItem('directus_token');
            if (!token) {
                router.push('/login');
                return;
            }
            setIsAuthenticated(true);
        };

        checkAuth();
    }, [router]);

    if (!isAuthenticated) {
        return null; // or a loading spinner
    }

    return <>{children}</>;
}
