import { Expense } from "@/types/expense";
import AddExpense from "./add-expense/AddExpense";
import { lastFetchedProps } from "../home";
import { Dispatch, SetStateAction, useState } from "react";
import EditExpense from "./edit-expense/EditExpense";
import expenseCategoryEnum from "@/enums/expenseCategory";

interface Props {
    expenses: Expense[],
    setExpenses: Dispatch<SetStateAction<Expense[]>>,
    lastFetchedProps: lastFetchedProps
}

type SortValues = "amountDesc" | "amountAsc" | "dateDesc" | "dateAsc";

export default function Expenses (props: Props) {

    const [expenseToEdit, setExpenseToEdit] = useState<Expense | null>(null);
    const [sortValue, setSortValue] = useState<SortValues>("dateDesc");
    const [filterValue, setFilterValue] = useState("");

    const deleteExpense = (expense: Expense) => {
        fetch(`/expense/delete/${expense.id}`, {
            method: "DELETE",
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as any)?.content,
                'X-Requested-With': 'XMLHttpRequest'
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

    //Exporting the currently viewed expenses to CSV
    const exportToCsv = () => {
        if (!props.lastFetchedProps) { 
            alert("Select a date to export expenses");
            return;
        }
        const csvContent = filteredExpenses.reduce((result, expense) => `${result}${expense.name},${expense.category},${expense.date},${expense.amount}\n`, "data:text/csv;charset=utf-8,Name,Category,Date,Amount\n");
        const link = document.createElement("a");
        link.setAttribute("href", encodeURI(csvContent));
        link.setAttribute("download", `${filterValue ? filterValue : 'All'}_Expenses_${props.lastFetchedProps.year}_${props.lastFetchedProps.month}`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    //Applying any sorts and filters
    const filteredExpenses = props.expenses.filter(expense => !filterValue || expense.category === filterValue).sort((a, b) => {
        switch (sortValue) {
            case "dateDesc":
                return new Date(b.date).getTime() - new Date(a.date).getTime();
            case "dateAsc":
                return new Date(a.date).getTime() - new Date(b.date).getTime();
            case "amountDesc":
                return b.amount - a.amount;
            case "amountAsc":
                return a.amount - b.amount;
        }
    })

    return (
        <>
            {expenseToEdit && <EditExpense expense={expenseToEdit} closeDialog={() => setExpenseToEdit(null)} {...props} />}
            <div className="border-gray-300 border-r flex p-3 min-h-0">
                <div className="pr-2 border-gray-200 border-r grow flex flex-col">
                    <h3 className="text-center font-bold text-xl">Expenses</h3>
                    <div className="pb-1 flex gap-1">
                        <label htmlFor="expenses-filter">View:</label>
                        <select className="pl-1 border border-black bg-white" id="expenses-filter" value={filterValue} onChange={(e) => setFilterValue(e.target.value)} autoComplete="off">
                            <option value="">All</option>
                            {Object.keys(expenseCategoryEnum).map(category => <option key={category}>{category}</option>)}
                        </select>
                        <label className='pl-3' htmlFor="expenses-sort">Sort:</label>
                        <select className="pl-1 border border-black bg-white" id="expenses-sort" value={sortValue} onChange={(e) => setSortValue(e.target.value as SortValues)} autoComplete="off">
                            <option value="dateDesc">Newest to Oldest</option>
                            <option value="dateAsc">Oldest To Newest</option>
                            <option value="amountDesc">Amount High to Low</option>
                            <option value="amountAsc">Amount Low to High</option>
                        </select>
                        <button className="rounded-sm border-gray-400 border hover:bg-gray-300 cursor-pointer px-3 ml-auto" onClick={exportToCsv}>Export to CSV</button>
                    </div>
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
                                {filteredExpenses.map((expense, index) => 
                                    <tr className={index % 2 ? "bg-blue-100" : undefined} key={expense.id}>
                                        <td className="border-r pl-1 border-black">{expense.name}</td>
                                        <td className="border-r pl-1 border-black">{expense.category}</td>
                                        <td className="border-r pl-1 border-black">{expense.date.split("-").reverse().join("/")}</td>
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