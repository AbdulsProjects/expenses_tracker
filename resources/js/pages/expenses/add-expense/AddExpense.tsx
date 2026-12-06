import { ChangeEvent, Dispatch, SetStateAction, SubmitEvent, useState } from 'react';
import expenseCategoryEnum from "@/enums/expenseCategory";
import { lastFetchedProps } from '@/pages/home';
import { Expense } from '@/types/expense';

interface Props {
    lastFetchedProps: lastFetchedProps,
    setExpenses: Dispatch<SetStateAction<Expense[]>>
}

export default function AddExpense(props: Props) {
    
    const [expenseToAdd, setExpenseToAdd] = useState({name: '', category: '', amount: '', date: ''});

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setExpenseToAdd(prevState => ({...prevState, [e.target.name]: e.target.value}));

    //Adding the expense
    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        fetch('/expense/add', {
            method: "POST",
            body: JSON.stringify(expenseToAdd),
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as any)?.content,
                'X-Requested-With': 'XMLHttpRequest'
            }
        })
            .then(response => response.json())
            .then(response => {
                //Handling validation errors
                if (response.errors) {
                    alert(Object.entries(response.errors).reduce((result, error, index) => `${result}${index ? '\n' : ''}${error[0]}: ${error[1]}`, ''));
                    return;
                }

                if (!response.date) { return; }

                //Manually pushing the added expense to the expenses array if it's in the last fetched range
                const dateParts = response.date.split("-");
                if (parseInt(dateParts[0]) === props.lastFetchedProps?.year && parseInt(dateParts[1]) === props.lastFetchedProps?.month) {
                    props.setExpenses(prevState => [...prevState, {...response, amount: parseFloat(response.amount)}]);
                }

                //Clearing the previous values
                setExpenseToAdd({name: '', category: '', amount: '', date: ''});
            });
    };

    return (
        <form className="flex flex-col w-50 p-2" onSubmit={handleSubmit}>
            <h3 className="text-center font-bold text-xl">Add Expense</h3>
            <label htmlFor="add-expense-name">Name</label>
            <input className="mb-4 pl-1 h-6 border border-black" id="add-expense-name" name='name' value={expenseToAdd.name} onChange={handleChange} type="text" autoComplete="off" />
            <label htmlFor="add-expense-category">Category</label>
            <select className="mb-4 pl-1 h-6 border border-black" id="add-expense-category" name='category' value={expenseToAdd.category} onChange={handleChange} autoComplete="off">
                <option value=""></option>
                {Object.keys(expenseCategoryEnum).map(category => <option value={category} key={category}>{category}</option>)}
            </select>
            <label htmlFor="add-expense-amount">Amount</label>
            <input className="mb-4 pl-1 h-6 border border-black" id="add-expense-amount" type="number" name='amount' value={expenseToAdd.amount} onChange={handleChange} autoComplete="off" />
            <label htmlFor="add-expense-date">Date</label>
            <input className="mb-8 pl-1 h-6 border border-black" id="add-expense-date" type="date" name='date' value={expenseToAdd.date} onChange={handleChange} autoComplete="off" />
            <button className="rounded-sm border-gray-400 border hover:bg-gray-300 cursor-pointer" title='Add expense'>Submit</button>
        </form>
    )
}