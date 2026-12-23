import { View, Text } from 'react-native'
import React from 'react'
import { Expense } from '@/constants/types'
import DynamicIcon from '../ui/DynamicIcon'
import { formatDate, formatGBP } from '@/utils/dataHandling'

interface TransactionCardProps extends Expense {
    index?: number | null,
    listLength?: number | null
}

const TransactionCard: React.FC<TransactionCardProps> = ({
    id,
    amount,
    description,
    expense_date,
    category,
    index,
    listLength
}) => {

    const handleIcon = (name: string): any => {
        
        switch (name) {
            case 'Food':
                return 'Hamburger' 
            case 'Transport':
                return 'CarFront'
            case 'Shopping':
                return 'ShoppingCart'
            case 'Hobbies': 
                return 'Gamepad2'
            case 'Other':
                return 'ClipboardList'
        }

    }

    return (
        <View
            className={`flex flex-row items-center justify-between w-full h-auto p-2 px-2.5 border rounded-md border-grayLight
                ${
                    index !== null && index === 0
                    ?   'rounded-t-md rounded-b-none'
                    :   'rounded-md'
                }
                ${
                    index !== null && index === listLength - 1
                    ?   'rounded-t-md rounded-b-none'
                    :   'rounded-md'
                }
                `}
        >
            
            {/* icon, name and category */}
            <View
                className='flex flex-row items-start w-3/5 gap-2'
            >
                <View
                    className='p-1 rounded bg-lightBlue'
                >
                    <DynamicIcon
                        name={handleIcon(category.name)}
                        color={'#1253ed'}
                        strokeWidth={1.2}
                        size={30}
                    />
                </View>
                <View
                    className='flex flex-col justify-between w-full h-10'
                >
                    <Text
                        className='text-dark font-poppins-medium text-base/tight'
                    >
                        {category.name}
                    </Text>
                    <Text
                        className='text-sm/tight font-poppins-regular text-gray/80'
                    >
                        {description}
                    </Text>
                </View>
            </View>

            {/* price and date */}
            <View
                className='flex flex-col items-end w-2/5 h-auto'
            >
                <Text
                    className='text-rose-500 font-poppins-medium text-base/tight'
                >
                    -{formatGBP(amount)}
                </Text>
                <Text
                    className='text-xs/tight text-gray/80 font-poppins-regular'
                >
                    {formatDate(expense_date)}
                </Text>
            </View>

        </View>
    )
}

export default TransactionCard