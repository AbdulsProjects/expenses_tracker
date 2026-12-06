import { Expense } from "@/types/expense";
import AddExpense from "./add-expense/AddExpense";
import { lastFetchedProps } from "../home";
import { Dispatch, SetStateAction, useState } from "react";
import EditExpense from "./edit-expense/EditExpense";

interface Props {
    expenses: Expense[],
    setExpenses: Dispatch<SetStateAction<Expense[]>>,
    lastFetchedProps: lastFetchedProps
}

export default function Expenses (props: Props) {

    const [expenseToEdit, setExpenseToEdit] = useState<Expense | null>(null);

    const deleteExpense = (expense: Expense) => {
        fetch(`expense/delete/${expense.id}`, {
            method: "DELETE",
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        })
            .then(response => {
                if (response.status === 200) {
                    props.setExpenses(prevState => prevState.filter(prevExpense => prevExpense !== expense));
                    return;
                }
                response.json().then(response => alert(response));
            });
    }

    return (
        <>
            {expenseToEdit && <EditExpense expense={expenseToEdit} closeDialog={() => setExpenseToEdit(null)} {...props} />}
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
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {props.expenses.map((expense, index) => 
                                    <tr className={index % 2 ? "bg-blue-100" : undefined} key={expense.id}>
                                        <td className="border-r pl-1 border-black">{expense.name}</td>
                                        <td className="border-r pl-1 border-black">{expense.category}</td>
                                        <td className="border-r pl-1 border-black">{expense.date}</td>
                                        <td className="text-end border-r pr-1 border-black">£{expense.amount.toLocaleString("en-US", {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                                        <td>
                                            <div className="flex justify-end pr-2">
                                                <button className="pr-3 text-blue-600 hover:text-blue-400 hover:underline cursor-pointer" onClick={() => setExpenseToEdit(expense)}>Edit</button>
                                                <button className="text-red-600 hover:text-red-400 hover:underline cursor-pointer" onClick={() => deleteExpense(expense)}>Delete</button>
                                            </div>
                                        </td>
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
        </>
    )
}