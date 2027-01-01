import { DateFormat, BarDatum, CategoryOutput } from '@/constants/types';
import { View, Text, TouchableOpacity, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { sumByCategory } from '@/utils/dataHandling';
import { mockData } from '@/mockData';
import DynamicIcon from '../ui/DynamicIcon'; 
import { usePathname } from 'expo-router' 
import { PieChart } from 'react-native-gifted-charts';

const StatsPieCard = () => {
    
    const location = usePathname()

    const [selected_date_format, set_selected_date_format] = useState<DateFormat>('This week')
    const [is_dropdown_active, set_is_dropdown_active] = useState(false) 

    const [sum, set_sum] = useState<CategoryOutput[]>([])

    const date_formats: DateFormat[]  = ['This week', 'This month', 'Last 6 mon']

    const date = new Date()

    const handle_select_date_format = (format: DateFormat): void => {
        set_selected_date_format(format)
        set_is_dropdown_active(false)
        set_sum(sumByCategory(mockData, selected_date_format, date))
    }

    useEffect(() => {
        set_sum(sumByCategory(mockData, selected_date_format, date))
    }, [])

    return (
        <View
            className='flex flex-col w-full h-auto gap-5 p-4 py-3 bg-white rounded-md shadow shadow-dark'
        >

            {/* top bar */}
            <View
                className='relative flex flex-row items-center justify-between w-full h-auto'
            >
                {/* dropdown btn */}
                <TouchableOpacity
                    className={`flex-row items-center gap-2 p-2 px-3 border rounded-full border-grayDark/50 ${location.includes('index') ? 'hidden' : 'flex'}`}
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
                    className={`${is_dropdown_active ? 'flex' : 'hidden'} w-40 h-auto bg-white shadow shadow-dark absolute top-12 left-0 rounded-md z-30`}
                >
                    <TouchableOpacity
                        className='w-full h-auto p-2 px-3 hover:bg-slate-400'
                        onPress={() => handle_select_date_format(date_formats[0])}
                    >
                        <Text
                            className='text-sm text-dark font-poppins-regular'
                        >
                            {date_formats[0]}
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        className='w-full h-auto p-2 px-3 hover:bg-slate-400'
                        onPress={() => handle_select_date_format(date_formats[1])}
                    >
                        <Text
                            className='text-sm text-dark font-poppins-regular'
                        >
                            {date_formats[1]}
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        className='w-full h-auto p-2 px-3 hover:bg-slate-400'
                        onPress={() => handle_select_date_format(date_formats[2])}
                    >
                        <Text
                            className='text-sm text-dark font-poppins-regular'
                        >
                            {date_formats[2]}
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* title */}
                <Text
                    className='text-sm font-poppins-medium text-dark/70'
                >
                    Overview (by category)
                </Text>

            </View>

            {/* piechart */}
            <View
                className='relative flex flex-row items-start justify-start w-full h-auto gap-4 pl-1'
            >
                
                <View
                    className='flex flex-col items-center justify-center absolute z-20 bg-white size-20 top-[1.8rem] left-8 rounded-full'
                >
                    <Text
                        className='text-center text-base/tight text-dark font-poppins-medium'
                    >
                        £{sum?.reduce((sum, item) => sum + item.value, 0)}
                    </Text>
                    <Text
                        className='text-xs text-dark/80 font-poppins-regular'
                    >
                        Total
                    </Text>
                </View>
                <PieChart
                    donut
                    data={sum}
                    innerCircleColor={'#ffffff'}
                    radius={60}
                    innerRadius={40}
                />

                {/* list of category would have been better to use Flatlist */}
                <View
                    className='flex flex-col gap-2'
                >
                    {/* item 1 */}
                    <View
                        className='flex flex-row items-center w-auto gap-2'
                    >
                        <View 
                            className={`size-3 rounded`}
                            style={{
                                backgroundColor: sum[0]?.color ?? '#1253ed'
                            }}    
                        ></View>
                        <View
                            className='flex flex-row items-center justify-between w-full pr-[12.25rem]'
                        >
                            <Text
                                className='text-sm text-dark font-poppins-medium'
                            >
                                {sum[0]?.category}
                            </Text>
                            <Text
                                className='text-sm text-dark font-poppins-regular'
                            >
                                £{sum[0]?.value.toFixed(2)}
                            </Text>
                        </View>
                    </View>

                    {/* item 2 */}
                    <View
                        className='flex flex-row items-center w-auto gap-2'
                    >
                        <View 
                            className={`size-3 rounded`}
                            style={{
                                backgroundColor: sum[1]?.color ?? '#1253ed'
                            }}    
                        ></View>
                        <View
                            className='flex flex-row items-center justify-between w-full pr-[12.25rem]'
                        >
                            <Text
                                className='text-sm text-dark font-poppins-medium'
                            >
                                {sum[1]?.category}
                            </Text>
                            <Text
                                className='text-sm text-dark font-poppins-regular'
                            >
                                £{sum[1]?.value.toFixed(2)}
                            </Text>
                        </View>
                    </View>

                    {/* item 3 */}
                    <View
                        className='flex flex-row items-center w-auto gap-2'
                    >
                        <View 
                            className={`size-3 rounded`}
                            style={{
                                backgroundColor: sum[2]?.color ?? '#1253ed'
                            }}    
                        ></View>
                        <View
                            className='flex flex-row items-center justify-between w-full pr-[12.25rem]'
                        >
                            <Text
                                className='text-sm text-dark font-poppins-medium'
                            >
                                {sum[2]?.category}
                            </Text>
                            <Text
                                className='text-sm text-dark font-poppins-regular'
                            >
                                £{sum[2]?.value.toFixed(2)}
                            </Text>
                        </View>
                    </View>

                    {/* item 4 */}
                    <View
                        className='flex flex-row items-center w-auto gap-2'
                    >
                        <View 
                            className={`size-3 rounded`}
                            style={{
                                backgroundColor: sum[3]?.color ?? '#1253ed'
                            }}    
                        ></View>
                        <View
                            className='flex flex-row items-center justify-between w-full pr-[12.25rem]'
                        >
                            <Text
                                className='text-sm text-dark font-poppins-medium'
                            >
                                {sum[3]?.category}
                            </Text>
                            <Text
                                className='text-sm text-dark font-poppins-regular'
                            >
                                £{sum[3]?.value.toFixed(2)}
                            </Text>
                        </View>
                    </View>

                    {/* item 5 */}
                    <View
                        className='flex flex-row items-center w-auto gap-2'
                    >
                        <View 
                            className={`size-3 rounded`}
                            style={{
                                backgroundColor: sum[4]?.color ?? '#1253ed'
                            }}    
                        ></View>
                        <View
                            className='flex flex-row items-center justify-between w-full pr-[12.25rem]'
                        >
                            <Text
                                className='text-sm text-dark font-poppins-medium'
                            >
                                {sum[4]?.category}
                            </Text>
                            <Text
                                className='text-sm text-dark font-poppins-regular'
                            >
                                £{sum[4]?.value.toFixed(2)}
                            </Text>
                        </View>
                    </View>

                </View>
                
            </View>

        </View>
    )
}

export default StatsPieCard

// <View
//     className='flex flex-row items-center w-auto gap-2'
// >
//     <View 
//         className={`w-4 h-4 rounded-md`}
//         style={{
//             backgroundColor: item.item.color
//         }}    
//     ></View>
//     <View
//         className='flex flex-row items-center justify-between w-full pr-8'
//     >
//         <Text
//             className='text-sm text-dark font-poppins-medium'
//         >
//             {item.item.category}
//         </Text>
//         <Text
//             className='text-sm text-dark font-poppins-regular'
//         >
//             £{item.item.total}
//         </Text>
//     </View>
// </View>