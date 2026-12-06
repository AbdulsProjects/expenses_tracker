import { Head, router } from "@inertiajs/react";
import MonthlyBudget from "./monthly-budget/MonthlyBudget";
import Expenses from "./expenses/Expenses";
import { useState, SubmitEvent, useEffect } from "react";
import { Expense } from "@/types/expense";
import Breakdown from "./breakdown/Breakdown";

const monthMap = {
    1: "January",
    2: "February",
    3: "March",
    4: "April",
    5: "May",
    6: "June",
    7: "July",
    8: "August",
    9: "September",
    10: "October",
    11: "November",
    12: "December"
}

export type lastFetchedProps = {
    month: number,
    year: number
} | null

export default function Home() {

    const [month, setMonth] = useState<number | null>(new Date().getMonth() + 1);
    const [year, setYear] = useState(new Date().getFullYear().toString());
    const [lastFetchedProps, setLastFetchedProps] = useState<lastFetchedProps>(null)
    const [expenses, setExpenses] = useState<Expense[]>([]);

    //Fetching the current month's expenses on mount    
    useEffect(() => {
        fetchExpenses(year, month);
        
        //Updating the csrf token
        fetch('/user/csrf-token')
            .then(response => response.json())
            .then(response => {
                if (response.csrfToken) {
                    (document.querySelector('meta[name="csrf-token"]') as any).content = response.csrfToken;
                }
            });

    }, [])

    //Generating the date and requesting the expenses for that month
    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        fetchExpenses(year, month);
    };

    const fetchExpenses = (year: string | null, month: number | null) => {
        if (month === null || !year) { 
            alert("Enter a date");
            return;
        }

        const yearInt = parseInt(year);
        if (isNaN(yearInt)) {
            alert("Enter a valid year");
            return;
        }

        //Generating the to date
        const toDate = new Date(yearInt, month);

        //Requesting expenses
        fetch(`/expense/get?from=${yearInt}-${month}-1&to=${toDate.getFullYear()}-${toDate.getMonth() + 1}-1`)
            .then(response => response.json())
            .then(response => {
                setExpenses((response ?? []).map((response: Omit<Expense, 'amount'> & {amount: string}) => ({...response, amount: parseFloat(response.amount)})));
                setLastFetchedProps({month: month, year: yearInt});
            });
    }

    return (
        <>
            <Head title="Home" />
            <div className="h-screen flex flex-col min-w-350 min-h-187.5">
                <div className="sticky top-0 bg-linear-to-r from-blue-500 via-cyan-500 to-blue-500 flex py-1 px-4">
                    <span className="text-white mr-auto">Expenses Tracker</span>
                    <form className="flex gap-3" onSubmit={handleSubmit}>
                        <span className="text-white">Expenses For Year</span>
                        <select className="pl-1 bg-white" value={month ?? ''} onChange={(e) => setMonth(e.target.value ? parseInt(e.target.value) : null)} autoComplete="off">
                            <option value=""></option>
                            {Object.entries(monthMap).map(monthPair => <option value={monthPair[0]} key={monthPair[0]}>{monthPair[1]}</option>)}
                        </select>
                        <span className="text-white">of Year </span>
                        <input className="pl-1 bg-white w-20" type="number" value={year} onChange={(e) => setYear(e.target.value)} autoComplete="off" />
                        <button className="bg-white rounded-sm w-6 h-6 flex items-center pl-1.25 border-gray-400 border hover:bg-gray-300 cursor-pointer">
                            <span>&#9654;</span>
                        </button>
                    </form>
                    <button className="text-white hover:text-gray-300 cursor-pointer hover:underline ml-auto" onClick={() => router.post("user/logout")}>Log Out</button>
                </div>
                <div className="grid grid-rows-[350px_1fr] grid-cols-[1fr_600px] grow min-h-0">
                    {!lastFetchedProps && 
                        <span className="centralise text-4xl italic font-bold">Loading...</span>
                    ||
                        <>
                            <MonthlyBudget expenses={expenses} />
                            <Breakdown expenses={expenses} />
                            <Expenses expenses={expenses} setExpenses={setExpenses} lastFetchedProps={lastFetchedProps} />
                        </>
                    }
                </div>
            </div>
        </>
    );
}
