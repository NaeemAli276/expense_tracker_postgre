import { View, Text } from 'react-native'
import React from 'react'
import { mockData } from '../../mockData.js'
import SafeWrapper from '@/components/ui/SafeWrapper'
import StatsBarChart from '@/components/features/StatsBarChart'
import StatsPieCard from '@/components/features/StatsPieCard'
import { ScrollView } from 'react-native'
import StatsLineChart from '@/components/features/StatsLineChart'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const stats = () => {
  
  const insets = useSafeAreaInsets()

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
        contentContainerClassName='w-full h-full min-h-[67.5rem] flex-col gap-5 p-1'
        style={{ 
          flex: 1,
        }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 64 }}
        showsVerticalScrollIndicator={false}
      >
        <StatsBarChart
          data={mockData}
        />
        <StatsPieCard/>
        <StatsLineChart/>
      </ScrollView>    

    </SafeWrapper>    
  )
}

export default stats