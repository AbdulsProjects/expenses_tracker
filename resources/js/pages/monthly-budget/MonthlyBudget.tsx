import { Expense } from "@/types/expense";
import { useState } from "react"

interface Props {
    expenses: Expense[]
}

export default function MonthlyBudget(props: Props) {

    const [monthlyBudget, setMonthlyBudget] = useState('0');
    
    return (
        <div className="border-gray-300 border-r border-b flex flex-col p-3">
            <h3 className="text-center font-bold text-xl">Budget</h3>
            <div className="grow flex items-center">
                <div style={{background: 'radial-gradient(closest-side, white 79%, transparent 80% 100%), conic-gradient(#dddddd 20%, var(--color-blue-500) 0)'}} className="remaining-budget-container rounded-full h-50 w-50 ml-auto mr-auto items-center justify-center flex">£1000 left</div>
            </div>
            <div className="flex items-center justify-center">
                Monthly Budget £
                <input className="border-black border w-25 h-6" type="number" min="1" step="any" value={monthlyBudget} onChange={(e) => setMonthlyBudget(e.target.value)} autoComplete="off" />
                <button className="bg-white rounded-sm w-15 border-gray-400 border hover:bg-gray-300 cursor-pointer ml-1">
                    <span>Apply</span>
                </button>
            </div>
        </div>
    )
}