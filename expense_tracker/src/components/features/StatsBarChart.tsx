import { View, Text, TouchableOpacity, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { BarChart } from 'react-native-gifted-charts'
import { Expense } from '@/constants/types'
import DynamicIcon from '../ui/DynamicIcon'
import { DateFormat, BarDatum } from '../../constants/types'
import { buildBarChartData } from '@/utils/dataHandling'
import Stats from '../../app/(tabs)/stats'

interface StatsBarChart {
    data: Expense[]
}


const StatsBarChart: React.FC<StatsBarChart> = ({
    data
}) => {

    // used for the width of the chart
    const [containerWidth, setContainerWidth] = useState(0);

    const [selected_date_format, set_selected_date_format] = useState<DateFormat>('This month')
    const [is_dropdown_active, set_is_dropdown_active] = useState(false) 

    const [filtered_data, set_filtered_data] = useState<BarDatum[]>(buildBarChartData(
        data,
        selected_date_format,
    ) ?? [])

    const date_formats: DateFormat[]  = ['This week', 'This month', 'Last 6 mon']

    const handle_select_date_format = (format: DateFormat): void => {
        set_selected_date_format(format)
        set_is_dropdown_active(false)
        set_filtered_data(buildBarChartData(data, format))
    }

    return (
        <View
            className='flex flex-col w-full gap-5 p-4 py-3 bg-white rounded-md shadow min-h-auto shadow-dark'
            onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
        >
            {/* top bar */}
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
                    className={`${is_dropdown_active ? 'flex' : 'hidden'} w-40 h-auto bg-white shadow shadow-dark absolute top-12 left-0 z-10 rounded-md`}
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

                {/* keys */}
                <View
                    className='flex flex-row items-center justify-end w-auto h-auto gap-2 '
                >
                    <View
                        className='flex flex-row items-center gap-2'
                    >
                        <View className='rounded size-3 bg-darkBlue'/>
                        <Text
                            className='font-poppins-regular text-sm/snug text-dark/70'
                        >
                            £ Expenses    
                        </Text>   
                    </View>
                </View>

            </View>
            
            {
                filtered_data.length <= 0
                ?   <View
                        className='flex items-center justify-center w-full h-full gap-3 pb-20'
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
                :   <View
                        className='flex flex-1 w-full h-auto min-h-72'
                    >
                        <BarChart
                            data={filtered_data}
                            barBorderRadius={4}
                            spacing={10}
                            roundToDigits={3}
                            maxValue={Math.max(...filtered_data.map(d => d.value)) * 1.2}
                            noOfSections={4}
                            parentWidth={containerWidth}
                            adjustToWidth                    
                        />
                    </View>     
            }
        </View>
    )
}

export default StatsBarChart