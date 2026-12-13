import { View, Text, FlatList } from 'react-native'
import React, { useEffect } from 'react'
import { PieChart } from 'react-native-gifted-charts'
import { getUniqueCategories } from '@/utils/dataHandling'


interface PieChartCardProps {
    title: string,
    data: Array<any>
}

const PieChartCard = ({

}) => {
    
    const pieData = [
        {id: 0, value: 40, color: '#f97316', category: 'Food'},
        {id: 1, value: 16, color: '#f97316', category: 'Food'},
        {id: 2, value: 3, color: '#f97316', category: 'Food'},
        {id: 3, value: 20, color: '#eab308', category: 'Transport'},
        {id: 4, value: 18, color: '#eab308', category: 'Transport'},
        {id: 5, value: 5, color: '#eab308', category: 'Transport'},
        {id: 6, value: 30, color: '#22c55e', category: 'Shopping'},
        {id: 7, value: 11, color: '#22c55e', category: 'Shopping'},
        {id: 8, value: 50, color: '#22c55e', category: 'Shopping'},
        {id: 9, value: 20, color: '#3b82f6', category: 'Entertainment'},
        {id: 10, value: 5, color: '#3b82f6', category: 'Entertainment'},
        {id: 11, value: 10, color: '#3b82f6', category: 'Entertainment'},
        {id: 12, value: 20, color: '#6366f1', category: 'Other'},
        {id: 13, value: 5, color: '#6366f1', category: 'Other'},
        {id: 14, value: 10, color: '#6366f1', category: 'Other'}
    ]
    
    useEffect(() => {
        console.log(getUniqueCategories(pieData))
    }, [])

    return (
        <View
            className='flex flex-col w-full h-auto gap-4 p-4 pt-3 bg-white rounded-md'
        >
            <View
                className='flex items-start justify-between w-full h-auto'
            >
                <Text
                    className='font-poppins-medium text-text'
                >
                    Spending overview
                </Text>
            </View>

            {/* piechart */}
            <View
                className='flex flex-row items-start justify-start w-full h-auto gap-4 pl-3'
            >
                <PieChart
                    donut
                    data={pieData}
                    innerCircleColor={'#fff'}
                    radius={60}
                    innerRadius={40}
                />
                <FlatList
                    data={getUniqueCategories(pieData)}
                    keyExtractor={(item: any, index: any) => index.toString()}
                    renderItem={(item: any) => (
                        <View
                            className='flex flex-row items-center w-auto gap-2'
                        >
                            <View className={`size-4 rounded-md bg-[${item.color}]`}></View>
                            <Text
                                className='text-text'
                            >
                                {item.category}
                            </Text>
                        </View>
                    )}
                />
            </View>

        </View>
    )
}

export default PieChartCard