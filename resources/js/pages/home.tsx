import DateInput from "@/components/DateInput";
import { Head, router } from "@inertiajs/react";
import MonthlyBudget from "./monthly-budget/MonthlyBudget";
import Expenses from "./expenses/Expenses";
import { useState } from "react";
import { Expense } from "@/types/expense";

export default function Home() {

    const [date, setDate] = useState('');
    const [expenses, setExpenses] = useState<Expense[]>([]);

    const fetchExpenses = () => fetch(`expense/get?date=${date}`)
        .then(response => response.json())
        .then(response => setExpenses(response ?? []));

    return (
        <>
            <Head title="Home" />
            <div className="h-screen flex flex-col">
                <div className="sticky top-0 bg-linear-to-r from-blue-500 via-cyan-500 to-blue-500 flex py-1 px-4">
                    <span className="text-white mr-auto">Expenses Tracker</span>
                    <div className="flex gap-3">
                        <span className="text-white">Expenses For </span>
                        <DateInput value={date} onChange={(e) => setDate(e.target.value)} />
                        <button className="bg-white rounded-sm w-6 h-6 flex items-center pl-1.25 border-gray-400 border hover:bg-gray-300 cursor-pointer" onClick={fetchExpenses}>
                            <span>&#9654;</span>
                        </button>
                    </div>
                    <button className="text-white hover:text-gray-300 cursor-pointer hover:underline ml-auto" onClick={() => router.post("user/logout")}>Log Out</button>
                </div>
                <div className="grid grid-rows-[350px_1fr] grid-cols-2 grow">
                    <MonthlyBudget />
                    <div></div>
                    <Expenses />
                    <div></div>
                </div>
            </div>
        </>
    );
}
