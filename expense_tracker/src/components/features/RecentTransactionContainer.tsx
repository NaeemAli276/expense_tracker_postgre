import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router' 

const RecentTransactionContainer = () => {
    
    const router = useRouter()
    
    return (
        <View
            className='flex flex-col w-full gap-3 rounded-lg shadow shadow-text/50 bg-white h-[35%] p-4 pt-3'
        >
            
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

        </View>
    )
}

export default RecentTransactionContainer