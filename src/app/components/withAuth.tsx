'use client';
import {useRouter, usePathname} from 'next/navigation';
import { ComponentType, useEffect, useState } from 'react';
import Swal from 'sweetalert2';

export function withAuth<p extends object>(Component: ComponentType<p>) {
    return function AuthenticatedComponent(props: p) {
        const router = useRouter();

        const pathname = usePathname();
        const [isLoggedIn, setIsLoggedIn] = useState(false);

        useEffect(() => {
            if (localStorage.getItem('logged') === 'true') {
                setIsLoggedIn(true);
            } else {
                if(pathname !== '/') {
                    Swal.fire('Atenção', 'Você precisa estar logado!', 'warning')
                    .then(() => router.push('/'));
                }
            }
        }, [router, pathname]);
        if (!isLoggedIn) {
            return null;
        }
        return <Component {...props} />;
    };
}