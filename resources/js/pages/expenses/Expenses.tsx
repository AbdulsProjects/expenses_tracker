import AddExpense from "./add-expense/AddExpense";

export default function Expenses () {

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
                </table>
            </div>
            <div>
                <AddExpense />
            </div>
        </div>
    )
}