import { View, Text } from 'react-native'
import React from 'react'
import DynamicIcon from '../ui/DynamicIcon'

interface ExpensesIncomeCardProps {
    type: 'income' | 'expenses',
}

const ExpensesIncomeCard: React.FC<ExpensesIncomeCardProps> = ({
    type = 'income'
}) => {

    const expensesCost = 53
    const income = 240

    return (
        <View
            className={`${type === 'expenses' ? 'bg-rose-100' : 'bg-emerald-100'} p-4 rounded-md w-1/2 h-28 shadow flex flex-col gap-1 py-3`}
        >
            
            {/* name */}
            <Text
                className={`font-poppins-regular text-base/tight ${type === 'expenses' ? 'text-rose-600' : 'text-emerald-600'}`}
            >
                {
                    type === 'expenses'
                    ? 'Expenses'
                    : 'Income'
                }
            </Text>

            {/* amount */}
            <View
                className='flex flex-row items-center w-full h-auto gap-1'
            >
                <Text
                    className={`font-poppins-medium text-3xl/tight ${type === 'expenses' ? 'text-rose-700' : 'text-emerald-700'}`}
                >
                    {
                        type === 'expenses'
                        ?  `£${expensesCost}`
                        : `£${income}`
                    }
                </Text>
                <View
                    className={`${type === 'expenses' ? 'rotate-90' : '-rotate-90'} pb-0.5`}
                >
                    <DynamicIcon
                        name='ChevronRight'
                        color={
                            type === 'expenses'
                            ?  `#be123c`
                            : `#047857`
                        }
                    />
                </View>
            </View>

            <Text
                className={`${type === 'expenses' ? 'text-rose-950' : 'text-emerald-950'} text-sm font-poppins-regular`}
            >
                This month
            </Text>

        </View> 
    )
}

export default ExpensesIncomeCard