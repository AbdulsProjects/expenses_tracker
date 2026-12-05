import DateInput from "@/components/DateInput";
import { Head, router, usePage } from "@inertiajs/react";

export default function Home() {

    const logout = () => {
        router.post("user/logout");
    }

    return (
        <>
            <div className="sticky top-0 bg-linear-to-r from-blue-500 via-cyan-500 to-blue-500 flex justify-between py-1 px-4">
                <span className="text-white">Expenses Tracker</span>
                <div className="flex gap-3">
                    <span className="text-white">View From</span>
                    <DateInput />
                    <span className="text-white">To</span>
                    <DateInput />
                    <button className="bg-white rounded-sm w-6 h-6 flex items-center pl-1.25 border-gray-400 border hover:bg-gray-300 cursor-pointer">
                        <span>&#9654;</span>
                    </button>
                </div>
                <button className="text-white hover:text-gray-300 cursor-pointer hover:underline" onClick={logout}>Log Out</button>
            </div>
            <Head title="Home" />
            {usePage().props.auth.user && 
                <span>Logged in as {usePage().props.auth.user!.username}</span>
            }
        </>
    );
}
