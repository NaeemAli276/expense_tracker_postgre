import { View, Text, TouchableOpacity, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { BarChart } from 'react-native-gifted-charts'
import { Expense } from '@/constants/types'
import DynamicIcon from '../ui/DynamicIcon'
import { DateFormat, BarDatum } from '../../constants/types'
import { buildBarChartData } from '@/utils/dateHandling'

interface StatisticBarChart {
    data: Expense[]
}


const StatisticBarChart: React.FC<StatisticBarChart> = ({
    data
}) => {

    const [selected_date_format, set_selected_date_format] = useState<DateFormat>('This week')
    const [is_dropdown_active, set_is_dropdown_active] = useState(false) 

    const [filtered_data, set_filtered_data] = useState<BarDatum[]>(buildBarChartData(
        data,
        selected_date_format,
    ) ?? [])

    const date_formats: DateFormat[]  = ['This week', 'This month', 'Last 6 months', 'This year']

    const handle_select_date_format = (format: DateFormat): void => {
        set_selected_date_format(format)
        set_is_dropdown_active(false)
        set_filtered_data(buildBarChartData(data, format))
    }

    useEffect(() => {
        console.log(filtered_data)
    }, [filtered_data])

    return (
        <View
            className='flex flex-col w-full gap-3 bg-white rounded-md h-[40%] shadow shadow-dark p-4 py-3'
        >
            <View
                className='relative flex flex-row items-center justify-between w-full h-auto'
            >
                {/* dropdown btn */}
                <TouchableOpacity
                    className='flex flex-row items-center gap-2 p-2 px-3 border rounded-full border-grayDark/50'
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
                    className={`${is_dropdown_active ? 'flex' : 'hidden'} w-40 h-40 bg-white shadow shadow-dark absolute top-12 left-0 z-10 rounded-md`}
                >
                    <FlatList
                        data={date_formats}
                        keyExtractor={(item) => item.toString()}
                        renderItem={({item}) => (
                            <TouchableOpacity
                                className='w-full h-auto p-2 px-3 hover:bg-slate-400'
                                onPress={() => handle_select_date_format(item)}
                            >
                                <Text
                                    className='text-sm text-dark font-poppins-regular'
                                >
                                    {item}
                                </Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>

                {/* keys */}
                <View
                    className='flex flex-row items-center justify-end w-auto h-auto gap-2 ml-auto'
                >
                    <View
                        className='flex flex-row items-center gap-2'
                    >
                        <View className='rounded-md size-4 bg-blue'/>
                        <Text
                            className='font-poppins-regular text-sm/snug text-dark/70'
                        >
                            Expenses    
                        </Text>   

                        <View className='rounded-md size-4 bg-darkBlue'/>
                        <Text
                            className='text-sm/snug font-poppins-regular text-dark/70'
                        >
                            Income    
                        </Text>   
                    </View>
                </View>

            </View>
            <View
                className='flex-1 w-auto h-auto p-5'
            >
                <BarChart
                    data={filtered_data}
                    barWidth={22}
                    spacing={14}
                    maxValue={Math.max(...filtered_data.map(d => d.value)) * 1.2}
                    noOfSections={4}
                />
            </View>
        </View>
    )
}

export default StatisticBarChart