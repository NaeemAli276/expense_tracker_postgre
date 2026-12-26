import { View, Text, TouchableOpacity, FlatList } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router' 
import { Expense } from '@/constants/types'
import TransactionCard from './TransactionCard'

const RecentTransactionContainer = () => {
    
    const router = useRouter()
    
    const transactions: Expense[] = [
        {
            id: 0,
            amount: -23,
            description: 'Ocarina Of Time',
            expense_date: '2026-12-14',
            category: {
                id: 3,
                name: 'Hobbies'
            }
        },
        {
            id: 1,
            amount: -7.5,
            description: 'Sensations',
            expense_date: '2026-12-15',
            category: {
                id: 0,
                name: 'Food'
            }
        },
        {
            id: 2,
            amount: -6.23,
            description: 'Uber',
            expense_date: '2026-12-11',
            category: {
                id: 1,
                name: 'Transport'
            }
        },
        {
            id: 3,
            amount: -30,
            description: 'New shoes',
            expense_date: '2026-12-17',
            category: {
                id: 2,
                name: 'Shopping'
            }
        },
        {
            id: 4,
            amount: -80,
            description: 'HMRC',
            expense_date: '2026-12-19',
            category: {
                id: 4,
                name: 'Other'
            }
        },
    ]

    return (
        <View
            className='flex flex-col w-full gap-3 rounded-lg shadow shadow-text/50 bg-white h-[35%] p-4 pt-3'
        >
            
            {/* top bar */}
            <View
                className='flex flex-row items-center justify-between w-full h-auto'
            >
                <Text
                    className='text-dark font-poppins-medium'
                >
                    Recent transactions
                </Text>
                <TouchableOpacity
                    className='p-1 px-2.5 rounded-full bg-lightBlue'
                    onPress={() => router.navigate('/(tabs)/transactions')}
                >
                    <Text
                        className='text-sm text-blue font-poppins-regular'
                    >
                        See all
                    </Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={transactions}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <TransactionCard
                        id={item.id}
                        amount={item.amount}
                        description={item.description}
                        expense_date={item.expense_date}
                        category={item.category}
                    />
                )}
                contentContainerClassName='flex flex-col gap-2'
                showsVerticalScrollIndicator={false}
            />

        </View>
    )
}

export default RecentTransactionContainer