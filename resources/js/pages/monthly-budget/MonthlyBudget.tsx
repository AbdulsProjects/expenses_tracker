import { Expense } from "@/types/expense";
import { usePage } from "@inertiajs/react";
import { useState } from "react"

interface Props {
    expenses: Expense[]
}

export default function MonthlyBudget(props: Props) {

    const [monthlyBudget, setMonthlyBudget] = useState(usePage().props.auth.user?.monthly_budget); //Display value of the monthly budget
    const [appliedMonthlyBudget, setAppliedMonthlyBudget] = useState(parseFloat(usePage().props.auth.user?.monthly_budget ?? '0')); //Value used for the remaining budget calculations. Is updated when the SQL field is updated
    
    const updateMonthlyBudget = () => {
        fetch(`/user/monthly_budget`, {
            method: "PUT",
            body: JSON.stringify({monthlyBudget}),
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as any)?.content,
                'X-Requested-With': 'XMLHttpRequest'
            }
        }).then(response => {
            if (response.ok) {
                setAppliedMonthlyBudget(parseFloat(monthlyBudget!));
                return;
            }
            
            response.json()
                .then(response => {
                    //Handling validation errors
                    if (response.errors) {
                        alert(Object.entries(response.errors).reduce((result, error, index) => `${result}${index ? '\n' : ''}${error[0]}: ${error[1]}`, ''));
                        return;
                    }
                });
        })
    }

    const expensesTotal = props.expenses.reduce((total, expense) => total += expense.amount, 0);

    return (
        <div className="border-gray-300 border-r border-b flex flex-col p-3">
            <h3 className="text-center font-bold text-xl">Budget</h3>
            <div className="grow flex items-center">
                {Boolean(appliedMonthlyBudget) && 
                    <div style={{background: `radial-gradient(closest-side, white 79%, transparent 80% 100%), conic-gradient(#dddddd ${expensesTotal > appliedMonthlyBudget ? 100 : (expensesTotal / appliedMonthlyBudget) * 100}%, var(--color-blue-500) 0)`}} className="remaining-budget-container rounded-full h-50 w-50 ml-auto mr-auto items-center justify-center flex">
                        {appliedMonthlyBudget > expensesTotal &&
                            <span>£{(appliedMonthlyBudget - expensesTotal).toLocaleString()} left</span>
                        ||
                            <span className='text-red-500'>Budget Exceeded</span>
                        }
                    </div>
                }
            </div>
            {!appliedMonthlyBudget && <span className="text-center text-gray-500 text-sm pb-1">Set a monthly budget to view remaining funds</span>}
            <div className="flex items-center justify-center">
                Monthly Budget £
                <input className="border-black border pl-1 w-25 h-6" type="number" min="1" step="any" value={monthlyBudget} onChange={(e) => setMonthlyBudget(e.target.value)} autoComplete="off" />
                <button className="bg-white rounded-sm w-15 border-gray-400 border hover:bg-gray-300 cursor-pointer ml-1" onClick={updateMonthlyBudget}>
                    Apply
                </button>
            </div>
        </div>
    )
}