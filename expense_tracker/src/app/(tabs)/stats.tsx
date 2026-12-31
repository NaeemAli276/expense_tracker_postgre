import { View, Text } from 'react-native'
import React from 'react'
import { mockData } from '../../mockData.js'
import SafeWrapper from '@/components/ui/SafeWrapper'
import StatisticBarChart from '@/components/features/StatisticBarChart'
import { ScrollView } from 'react-native'

const stats = () => {
  
  return (
    <SafeWrapper>

      {/* blue header background */}
      <View
        className='absolute top-0 left-0 w-[120%] h-[17.75rem] bg-blue'
      >
      </View>

      <View
        className='flex flex-row items-center w-full h-auto'
      >
        <Text
          className='text-2xl text-white font-poppins-semibold'
        >
          Statistics
        </Text>
      </View>

      <ScrollView
        className='flex flex-col flex-1 w-full h-full p-0.5'
        showsVerticalScrollIndicator={false}
      >
        <StatisticBarChart
          data={mockData}
        />
      </ScrollView>    

    </SafeWrapper>    
  )
}

export default stats