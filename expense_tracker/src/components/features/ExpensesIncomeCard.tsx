import { View, Text } from 'react-native'
import React from 'react'

interface ExpensesIncomeCardProps {
    type: 'income' | 'expenses',
}

const ExpensesIncomeCard: React.FC<ExpensesIncomeCardProps> = ({
    type = 'income'
}) => {
    return (
        <View
            className={`bg-white p-4 rounded-md w-1/2 h-32 shadow shadow-sm flex flex-col gap-3 py-3`}
        >
            
            {/* name */}
            <Text
                className={`font-poppins-medium text-lg/tight ${type === 'expenses' ? 'text-rose-700' : 'text-emerald-700'}`}
            >
                {
                    type === 'expenses'
                    ? 'Expenses'
                    : 'Income'
                }
            </Text>

            {/* amount */}
            <Text
                className={`font-poppins-medium text-lg/tight ${type === 'expenses' ? 'text-rose-700' : 'text-emerald-700'}`}
            >

            </Text>

        </View> 
    )
}

export default ExpensesIncomeCard