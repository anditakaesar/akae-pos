import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { restoreToken } from '@/lib/directus';
import CONSTANTS from '@/lib/constants';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const checkAuth = () => {
            restoreToken();
            const token = localStorage.getItem(CONSTANTS.COOKIES.DIRECTUS_TOKEN);
            if (!token) {
                router.push(CONSTANTS.ROUTES.LOGIN);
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
