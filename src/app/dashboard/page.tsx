"use client";
import { getCurrentUser } from "@/lib/directus";
import { useEffect, useState } from "react";
import AuthLayout from "@/components/AuthLayout";
import { User } from "@/types/user";

export default function DashboardPage() {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const userData = await getCurrentUser();
                setUser(userData);
            } catch (error) {
                console.error('Error fetching user:', error);
            }
        };
        fetchUser();
    }, []);

    return (
        <AuthLayout>
            <div>
                <h1>Dashboard Page</h1>
                <h2>User Info</h2>
                {user && (
                    <div>
                        <p>Email: {user.email}</p>
                        <p>Role: {user.role}</p>
                        <p>Branch: {user.branch}</p>
                    </div>
                )}
            </div>
        </AuthLayout>
    );
}