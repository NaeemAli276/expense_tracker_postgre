import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { categories, CategoryOutput, DateFormat } from '../../constants/types' 
import { LineChart } from 'react-native-gifted-charts'
import DynamicIcon from '../ui/DynamicIcon'

const StatsLineChart = () => {
    
    const [selected_date_format, set_selected_date_format] = useState<DateFormat>('This month')
    const [selected_category, set_selected_category] = useState<categories>('None')

    const [is_date_dropdown_active, set_is_date_dropdown_active] = useState(false) 
    const [is_category_dropdown_active, set_is_category_dropdown_active] = useState(false)

    const [sum, set_sum] = useState<CategoryOutput[]>([])

    const date_formats: DateFormat[]  = ['This month', 'Last 6 mon']
    const categories = ['Hobbies', 'Other', 'Shopping', 'Transport', 'Food', 'None']

    const date = new Date()

    const handle_select_date_format = (format: DateFormat): void => {
        set_selected_date_format(format)
        set_is_date_dropdown_active(false)
    }

    const handle_select_category_format = (category: string): void => {
        
    }

    return (
        <View
            className='flex flex-col w-full h-auto gap-5 p-4 py-3 bg-white rounded-md shadow shadow-dark'
        >

            {/* top bar */}
            <View
                className='flex flex-row items-center justify-between w-full h-auto'
            >

                {/* title */}
                <Text
                    className='text-sm font-poppins-medium text-dark/70'
                >
                    {
                        selected_date_format === 'This month'
                        ?   'Monthly trend'
                        :   'Last 6 months'
                    }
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
                :   <View
                        className='flex w-full h-auto'
                    >
                        <LineChart
                            
                        />
                    </View>
            }

            <View
                className='flex flex-row items-center w-full h-auto gap-2'
            >
                {/* date selection */}
                <View
                    className='relative w-auto h-auto'
                >
                    {/* dropdown btn */}
                    <TouchableOpacity
                        className={`flex-row items-center gap-2 p-2 px-3 border rounded-full border-grayDark/50`}
                        onPress={() => set_is_date_dropdown_active(!is_date_dropdown_active)}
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
                        className={`${is_date_dropdown_active ? 'flex' : 'hidden'} w-32 h-auto bg-white shadow shadow-dark absolute bottom-12 left-0 z-30 rounded-md`}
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
                </View>

                {/* categorts select */}
                <View
                    className='relative w-auto h-auto'
                >
                    {/* dropdown btn */}
                    <TouchableOpacity
                        className={`flex-row items-center gap-2 p-2 px-3 border rounded-full border-grayDark/50`}
                        onPress={() => set_is_category_dropdown_active(!is_category_dropdown_active)}
                    >
                        <Text
                            className='text-sm font-poppins-regular text-dark'
                        >
                            {selected_category}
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
                        className={`${is_category_dropdown_active ? 'flex' : 'hidden'} w-32 h-auto bg-white shadow shadow-dark absolute bottom-12 left-0 z-30 rounded-md`}
                    >
                        {
                            categories.map((item) => (
                                <TouchableOpacity
                                    className='w-full h-auto p-2 px-3 hover:bg-slate-400'
                                    onPress={() => handle_select_category_format(item)}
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
                </View>
            </View>

        </View>
    )
}

export default StatsLineChart