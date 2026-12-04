import { Head, router, usePage } from '@inertiajs/react';

export default function Welcome() {

    const logout = () => {
        router.post('user/logout');
    }

    return (
        <>
            <Head title="Welcome" />
            {usePage().props.auth.user && 
                <span>Logged in as {usePage().props.auth.user!.username}</span>
            }
            <button onClick={logout}>Logout</button>
        </>
    );
}
