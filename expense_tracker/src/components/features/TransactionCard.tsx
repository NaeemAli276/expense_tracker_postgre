import { View, Text } from 'react-native'
import React from 'react'
import { Expense } from '@/constants/types'

const TransactionCard: React.FC<Expense> = ({
    id,
    amount,
    description,
    expense_date,
    category
}) => {
    return (
        <View>
            <Text>TransactionCard</Text>
        </View>
    )
}

export default TransactionCard