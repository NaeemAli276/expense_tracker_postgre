import { DateFormat, CategoryOutput, graphDatum } from '@/constants/types';
import { View, Text, TouchableOpacity, FlatList, useWindowDimensions } from 'react-native'
import React, { useEffect, useState } from 'react'
import { buildChartData, sumByCategory } from '@/utils/dataHandling';
import { mockData } from '@/mockData';
import DynamicIcon from '../ui/DynamicIcon'; 
import { usePathname } from 'expo-router' 
import { LineChart, PieChart } from 'react-native-gifted-charts';

const StatsLineChart = () => {
    
    const [selected_date_format, set_selected_date_format] = useState<DateFormat>('This week')
    const [is_dropdown_active, set_is_dropdown_active] = useState(false) 

    const [sum, set_sum] = useState<graphDatum[]>([])

    const date_formats: DateFormat[]  = ['This week', 'This month', 'Last 6 mon']

    const date = new Date()

    const [containerWidth, setContainerWidth] = useState(0);

    const handle_select_date_format = (format: DateFormat): void => {
        set_selected_date_format(format)
        set_is_dropdown_active(false)
        set_sum(buildChartData(mockData, format))
    }

    const { width: screenWidth } = useWindowDimensions();
    // Assume card has 16px horizontal padding on each side
    const cardWidth = screenWidth - 32;
    // Reserve 40px for Y-axis labels (adjust based on actual label length)
    const yAxisWidth = 40;
    const chartWidth = cardWidth - yAxisWidth;

    useEffect(() => {
        set_sum(buildChartData(mockData, selected_date_format))
    }, [])

    return (
        <View
            className='flex flex-col w-full h-auto gap-5 p-4 py-3 bg-white rounded-md shadow shadow-dark '
            onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
        >

            {/* top bar */}
            <View
                className='relative flex flex-row items-center justify-between w-full h-auto'
            >
                {/* dropdown btn */}
                <TouchableOpacity
                    className={`flex-row items-center gap-2 p-2 px-3 border rounded-full border-grayDark/50`}
                    onPress={() => set_is_dropdown_active(!is_dropdown_active)}
                >
                    <Text
                        className='text-sm font-poppins-regular text-dark'
                    >
                        {selected_date_format}
                    </Text>
                    <View
                        className='rotate-90'
                    >
                        <DynamicIcon
                            name='ChevronRight'
                            size={16}
                            strokeWidth={1.2}
                        />
                    </View>
                </TouchableOpacity>
                
                {/* dropdown menu */}
                <View
                    className={`${is_dropdown_active ? 'flex' : 'hidden'} w-40 h-auto bg-white shadow shadow-dark absolute top-12 left-0 z-30 rounded-md`}
                >
                    {
                        date_formats.map((item) => (
                            <TouchableOpacity
                                className='w-full h-auto p-2 px-3 hover:bg-slate-400'
                                onPress={() => handle_select_date_format(item)}
                                key={item}
                            >
                                <Text
                                    className='text-sm text-dark font-poppins-regular'
                                >
                                    {item}
                                </Text>
                            </TouchableOpacity>       
                        ))
                    }
                </View>

                {/* title */}
                <Text
                    className='text-sm font-poppins-medium text-dark/70'
                >
                    Overview by date
                </Text>

            </View>

            {
                sum.length <= 0
                ?   <View
                        className='flex items-center justify-center w-full gap-3 min-h-44'
                    >
                        <View
                            className='w-auto h-auto p-2 rounded-full bg-lightBlue'
                        >
                            <DynamicIcon
                                name='BanknoteX'
                                strokeWidth={1.2}
                                color={'#03369D'}
                                size={48}
                            />
                        </View>
                        <View
                            className='flex flex-col w-auto h-auto gap-0'
                        >
                            <Text
                                className='text-lg text-center text-dark font-poppins-medium'
                            >
                                No Transactions
                            </Text>
                            <Text
                                className='text-sm text-center text-dark/60 font-poppins-regular'
                            >
                                We couldn't find any transactions.
                            </Text>
                        </View>
                    </View>   
                :   
                    <View
                        className='relative'
                    >
                        <LineChart
                            data={sum}
                            areaChart
                            color='#1253ed'
                            startFillColor='#03369D'
                            hideDataPoints
                            curved
                            parentWidth={chartWidth}
                            yAxisLabelWidth={yAxisWidth}
                            endSpacing={0}
                            adjustToWidth
                        />
                    </View>
            }

        </View>
    )
}

export default StatsLineChart