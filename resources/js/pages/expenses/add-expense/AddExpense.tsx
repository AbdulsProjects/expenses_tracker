import { ChangeEvent, SubmitEvent, useState } from 'react';
import expenseCategoryEnum from '../../../enums/expenseCategory';
import { router } from '@inertiajs/react';

export default function AddExpense() {
    
    const [expenseToAdd, setExpenseToAdd] = useState({name: '', category: '', amount: '', date: ''});

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setExpenseToAdd(prevState => ({...prevState, [e.target.name]: e.target.value}));


    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        router.post('expense/add', expenseToAdd);
    };

    return (
        <form className="flex flex-col w-50 p-2" onSubmit={handleSubmit}>
            <h3 className="text-center font-bold text-xl">Add Expense</h3>
            <label htmlFor="add-expense-name">Name</label>
            <input className="mb-4 pl-1 h-6 border border-black" id="add-expense-name" name='name' value={expenseToAdd.name} onChange={handleChange} type="text" />
            <label htmlFor="add-expense-category">Category</label>
            <select className="mb-4 pl-1 h-6 border border-black" id="add-expense-category" name='category' value={expenseToAdd.category} onChange={handleChange}>
                <option value=""></option>
                {Object.keys(expenseCategoryEnum).map(category => <option value={category} key={category}>{category}</option>)}
            </select>
            <label htmlFor="add-expense-amount">Amount</label>
            <input className="mb-4 pl-1 h-6 border border-black" id="add-expense-amount" type="number" name='amount' value={expenseToAdd.amount} onChange={handleChange} />
            <label htmlFor="add-expense-date">Date</label>
            <input className="mb-8 pl-1 h-6 border border-black" id="add-expense-date" type="date" name='date' value={expenseToAdd.date} onChange={handleChange} />
            <button className="rounded-sm border-gray-400 border hover:bg-gray-300 cursor-pointer" title='Add expense'>Submit</button>
        </form>
    )
}