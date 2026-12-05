import { Expense } from "@/types/expense";
import AddExpense from "./add-expense/AddExpense";
import { lastFetchedProps } from "../home";
import { Dispatch, SetStateAction } from "react";

interface Props {
    expenses: Expense[],
    setExpenses: Dispatch<SetStateAction<Expense[]>>,
    lastFetchedProps: lastFetchedProps
}

export default function Expenses (props: Props) {

    return (
        <div className="border-gray-300 border-r flex p-3 min-h-0">
            <div className="pr-2 border-gray-200 border-r grow flex flex-col">
                <h3 className="text-center font-bold text-xl">Expenses</h3>
                <div className="grow border-black border overflow-auto min-h-0">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-blue-500 top-0 sticky">
                                <th className="text-white">Name</th>
                                <th className="text-white">Category</th>
                                <th className="text-white">Date</th>
                                <th className="text-white">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {props.expenses.map((expense, index) => 
                                <tr className={index % 2 ? "bg-blue-100" : undefined} key={expense.id}>
                                    <td className="border-r pl-1 border-black">{expense.name}</td>
                                    <td className="border-r pl-1 border-black">{expense.category}</td>
                                    <td className="border-r pl-1 border-black">{expense.date}</td>
                                    <td className="flex justify-end pr-1">£{expense.amount.toLocaleString("en-US", {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <div>
                <AddExpense {...props} />
            </div>
        </div>
    )
}