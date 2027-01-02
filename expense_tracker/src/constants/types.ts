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

export type DateFormat = 'This week' | 'This month' | 'Last 6 mon';

export type BarDatum = {
    value: number;
    label: string;
    frontColor?: string;
};

export interface DataItem {
    id: number;
    value: number;
    color: string;
    category: string;
}

export interface CategorySummary {
    category: string;
    color: string;
    total: number;
    percentage: number;
}

export type CategoryOutput = {
    id: number;
    value: number;
    color: string;
    category: string;
};

export type categories = 'Transport' | 'Hobbies' | 'Shopping' | 'Food' | 'Other' | ''

export type lineChartItem = {
    value: number
    label: string
}