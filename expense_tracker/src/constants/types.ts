export type User = {
    id: number
    email: string
    name: string
}

export type Expense = {
    id: number
    amount: number
    description: string | null
    expense_date: string,
    category: {
        id: number
        name: string
    }
}
