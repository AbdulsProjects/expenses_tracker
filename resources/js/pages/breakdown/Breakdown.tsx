import expenseCategoryEnum from "@/enums/expenseCategory";
import { Expense } from "@/types/expense";
import { Legend, Pie, PieChart, ResponsiveContainer, Sector, Tooltip } from 'recharts';

interface Props {
    expenses: Expense[]
}

export default function Breakdown (props: Props) {
    
    //Grouping the expenses by category
    const groupedExpenses = props.expenses.reduce((result, expense) => {
        result.data[expense.category] = {
            ...result.data[expense.category], 
            count: result.data[expense.category].count + 1, 
            total: result.data[expense.category].total + expense.amount
        };
        result.totalExpense += expense.amount;
        result.totalCount++;
        return result;
    }, 
        {
            data: Object.entries(expenseCategoryEnum).reduce((allCategories, category) => {
                allCategories[category[0]] = {count: 0, total: 0, colour: category[1]};
                return allCategories;
            }, {} as {[index: string]: {count: number, total: number, colour: string}}),
            totalExpense: 0,
            totalCount: 0
        }
    );

    return (
        <div className="flex row-span-2 w-full flex-col p-3">
            <h3 className="text-center font-bold text-xl">Breakdown</h3>
            <ResponsiveContainer>
                <PieChart>
                    <Pie 
                        data={Object.entries(groupedExpenses.data).map(category => ({name: category[0], value: category[1].total, fill: expenseCategoryEnum[category[0] as keyof typeof expenseCategoryEnum]}))}
                        dataKey="value"
                        shape={(props) => <Sector {...props} fill={expenseCategoryEnum[props.name as keyof typeof expenseCategoryEnum]} />}
                    />
                    <Tooltip formatter={(label) => `£${label?.toLocaleString()}`} />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
            <table className="border border-black">
                <thead>
                    <tr className="bg-blue-500">
                        <th className="text-white">Category</th>
                        <th className="text-white">Expenses</th>
                        <th className="text-white">Total</th>
                        <th className="text-white">Percentage</th>
                    </tr>
                </thead>
                <tbody>
                    {Object.entries(groupedExpenses.data).map((entry, index) => 
                        <tr className={index % 2 ? 'bg-blue-100' : undefined} key={entry[0]}>
                            <td className="pl-1 border-r border-black">{entry[0]}</td>
                            <td className="text-center border-r border-black">{entry[1].count.toLocaleString()}</td>
                            <td className="text-end border-r border-black pr-1">£{entry[1].total.toLocaleString()}</td>
                            <td className="text-center">{Math.round(groupedExpenses.totalExpense && entry[1].total ? entry[1].total / (groupedExpenses.totalExpense / 100) : 0)}%</td>
                        </tr>
                    )}
                    <tr className='bg-blue-100'>
                        <td className="border-r border-black">Total</td>
                        <td className="text-center border-r border-black">{groupedExpenses.totalCount.toLocaleString()}</td>
                        <td className="text-end border-r border-black pr-1">£{groupedExpenses.totalExpense.toLocaleString()}</td>
                        <td></td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}