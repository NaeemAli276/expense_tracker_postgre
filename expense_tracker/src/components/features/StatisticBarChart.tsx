import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { BarChart } from 'react-native-gifted-charts'
import { Expense } from '@/constants/types'

interface StatisticBarChart {
    data: Expense[]
}


const StatisticBarChart: React.FC<StatisticBarChart> = ({
    data
}) => {

    const [selected_date_format, set_selected_date_format] = useState('This week')

    const date_formats = ['This week', 'This month', 'Last 6 months', 'This year']

    return (
        <View
            className='flex flex-col w-full gap-3 bg-white rounded-md h-[40%] shadow shadow-dark'
        >
            <View
                className='relative flex flex-row items-center justify-between w-full h-auto'
            >
                <TouchableOpacity>
                    {}
                </TouchableOpacity>
            </View>
            {/* <View
                className='flex-1 w-auto h-auto'
            >
                <BarChart
                    data={barData}
                    barWidth={15}
                    spacing={2}
                    roundedTop
                />
            </View> */}
        </View>
    )
}

export default StatisticBarChart