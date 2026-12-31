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

export type DateFormat = 'This week' | 'This month' | 'Last 6 months' | 'This year';

export type BarDatum = {
    value: number;
    label: string;
    frontColor?: string;
};