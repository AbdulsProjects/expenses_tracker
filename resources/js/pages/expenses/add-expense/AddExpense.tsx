import { ChangeEvent, useState } from 'react';
import expenseCategoryEnum from '../../../enums/expenseCategory';

export default function AddExpense() {
    
    const [expenseToAdd, setExpenseToAdd] = useState({name: '', category: '', amount: ''});

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setExpenseToAdd(prevState => ({...prevState, [e.target.name]: e.target.value}));

    return (
        <div className="grid grid-cols-[repeat(3,auto_minmax(0,1fr))_auto] w-full items-center py-1">
            <label htmlFor="add-expense-name">Name</label>
            <input className="pl-1 border border-black ml-1" id="add-expense-name" name='name' value={expenseToAdd.name} onChange={handleChange} type="text" />
            <label className="ml-3" htmlFor="add-expense-category">Category</label>
            <select className="pl-1 h-full border border-black ml-1" id="add-expense-category" name='category' value={expenseToAdd.category} onChange={handleChange}>
                <option value=""></option>
                {Object.keys(expenseCategoryEnum).map(category => <option value={category} key={category}>{category}</option>)}
            </select>
            <label className="ml-3" htmlFor="add-expense-amount">Amount</label>
            <input className="pl-1 border border-black ml-1" id="add-expense-amount" type="number" name='amount' value={expenseToAdd.amount} onChange={handleChange} />
            <button className="rounded-sm border-gray-400 border hover:bg-gray-300 cursor-pointer w-6 ml-3" title='Add expense'>+</button>
        </div>
    )
}