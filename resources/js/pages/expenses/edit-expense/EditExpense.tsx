import expenseCategoryEnum from "@/enums/expenseCategory";
import { lastFetchedProps } from "@/pages/home";
import { Expense } from "@/types/expense"
import { ChangeEvent, SubmitEvent, Dispatch, SetStateAction, useEffect, useRef, useState } from "react";

interface Props {
    expense: Expense,
    closeDialog: () => void,
    setExpenses: Dispatch<SetStateAction<Expense[]>>,
    lastFetchedProps: lastFetchedProps
}

export default function EditExpense (props: Props) {
    
    const [newExpense, setNewExpense] = useState({...props.expense});

    const dialogRef = useRef<HTMLDialogElement | null>(null);
    
    useEffect(() => {
        if (!dialogRef.current) { return; }
        dialogRef.current.showModal();
    }, [dialogRef.current])

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setNewExpense(prevState => ({...prevState, [e.target.name]: e.target.value}));

    const editExpense = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        fetch(`/expense/edit/${newExpense.id}`, {
            method: "PUT",
            body: JSON.stringify(newExpense),
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': (document.querySelector('meta[name="csrf-token"]') as any)?.content,
                'X-Requested-With': 'XMLHttpRequest'
            }
        }).then(response => {
            //Handling forbidden errors
            if (response.status === 403) {
                response.json().then(response => alert(response));
            } else {
                response.json().then(response => {
                    //Handling validation errors
                    if (response.errors) {
                        alert(Object.entries(response.errors).reduce((result, error, index) => `${result}${index ? '\n' : ''}${error[0]}: ${error[1]}`, ''));
                        return;
                    }

                    //Removing the expense if it's now out of the date range
                    const dateParts = response.date.split("-");
                    if (parseInt(dateParts[0]) !== props.lastFetchedProps?.year || parseInt(dateParts[1]) !== props.lastFetchedProps?.month) {
                        props.setExpenses(prevState => prevState.filter(prevExpense => prevExpense !== props.expense));
                    } else {
                        //Updating the expense in state if it's still in the date range
                        props.setExpenses(prevState => prevState.map(prevExpense => prevExpense === props.expense ? {...response, amount: parseFloat(response.amount)} : prevExpense))
                    }

                    props.closeDialog();
                })
            }
        })
    }

    return (
        <dialog id="edit-expense-dialog" className="p-2 border border-black rounded-xl centralise" ref={dialogRef} onClose={props.closeDialog}>
            <h3 className="text-center font-bold text-xl pb-2">Edit Expense</h3>
            <form className="grid grid-cols-[auto_1fr] gap-1" onSubmit={editExpense}>
                <label htmlFor="edit-expense-name">Name</label>
                <input className="pl-1 border border-black" id="edit-expense-name" name="name" type="text" value={newExpense.name} onChange={handleChange} />
                <label htmlFor="edit-expense-category">Category</label>
                <select className="pl-1 border border-black" id="edit-expense-category" name="category" value={newExpense.category} onChange={handleChange}>
                    {Object.keys(expenseCategoryEnum).map(category => <option value={category} key={category}>{category}</option>)}
                </select>
                <label htmlFor="edit-expense-date">Date</label>
                <input className="pl-1 border border-black" id="edit-expense-date" name="date" type="date" value={newExpense.date} onChange={handleChange} />
                <label htmlFor="edit-expense-amount">Amount</label>
                <input className="pl-1 border border-black" id="edit-expense-amount" name="amount" type="number" value={newExpense.amount} onChange={handleChange} />
                <div className="flex justify-end gap-2 pt-1 col-span-2">
                    <button className="text-red-600 hover:text-red-400 hover:underline cursor-pointer" type="button" onClick={props.closeDialog}>Cancel</button>
                    <button className="text-blue-600 hover:text-blue-400 hover:underline cursor-pointer" type="submit">Save</button>
                </div>
            </form>
        </dialog>
    )
}