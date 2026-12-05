import AddExpense from "./add-expense/AddExpense";

export default function Expenses () {
    return (
        <div className="border-gray-300 border-r flex flex-col p-3">
            <h3 className="text-center font-bold text-xl">Expenses</h3>
            <AddExpense />
            <table className="border-black border">
                <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Amount</th>
                </tr>
            </table>
        </div>
    )
}