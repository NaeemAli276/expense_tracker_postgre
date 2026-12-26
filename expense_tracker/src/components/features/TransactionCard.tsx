import { View, Text } from 'react-native'
import React, { useEffect } from 'react'
import { Expense } from '@/constants/types'
import DynamicIcon from '../ui/DynamicIcon'
import { formatDate, formatGBP } from '@/utils/dataHandling'

interface TransactionCardProps extends Expense {
    isFirst?: boolean,
    isLast?: boolean,
    inTransactionScreen?: boolean
}

const TransactionCard: React.FC<TransactionCardProps> = ({
    id,
    amount,
    description,
    expense_date,
    category,
    isFirst = false,
    isLast = false,
    inTransactionScreen = false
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
            case 'Income':
                return 'Banknote'
        }

    }
    
    return (
        <View
            className={`flex flex-row items-center justify-between w-full h-auto p-2 pr-2.5 bg-white
                ${
                    inTransactionScreen === true
                    ?   isFirst === true
                        ?   'rounded-t-md rounded-b-none border-t border-x border-grayLight'
                        :   isLast === true
                            ?   'rounded-b-md border border-grayLight'
                            :   'border-x border-grayLight border-t'
                    :   'rounded-md border border-grayLight'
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
                    className={`${amount < 0 ? 'text-rose-500' : 'text-green-600'} font-poppins-medium text-base/tight`}
                >
                    {formatGBP(amount)}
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