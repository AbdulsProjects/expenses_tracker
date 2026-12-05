import expenseCategoryEnum from "@/enums/expenseCategory";

export type Expense = {
    id: number,
    category: keyof typeof expenseCategoryEnum,
    name: string,
    amount: number,
    date: string
}