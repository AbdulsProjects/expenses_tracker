import { Expense } from "@/types/expense";
import AddExpense from "./add-expense/AddExpense";

interface Props {
    expenses: Expense[]
}

export default function Expenses (props: Props) {

    return (
        <div className="border-gray-300 border-r flex p-3">
            <div className="border-gray-200 border-r grow">
                <h3 className="text-center font-bold text-xl">Expenses</h3>
                <table className="border-black border w-full">
                    <tr>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Amount</th>
                    </tr>
                    {props.expenses.map(expense => 
                        <tr key={expense.id}>
                            <td>{expense.name}</td>
                            <td>{expense.category}</td>
                            <td>{expense.amount}</td>
                        </tr>
                    )}
                </table>
            </div>
            <div>
                <AddExpense />
            </div>
        </div>
    )
}