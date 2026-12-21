import { View, Text } from 'react-native'
import React from 'react'
import { useAuthStore } from '@/stores/authStore'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Redirect } from 'expo-router'
import DynamicIcon from '@/components/ui/DynamicIcon'
import SafeWrapper from '@/components/ui/SafeWrapper'
import ExpensesIncomeCard from '@/components/features/ExpensesIncomeCard'
import PieChartCard from '@/components/features/PieChartCard'
import RecentTransactionContainer from '@/components/features/RecentTransactionContainer'

const index = () => {
  
  const { isLoading, isAuthenticated, user } = useAuthStore()

  if (isLoading) {
    return (
      <SafeAreaView
        className='flex flex-row items-center justify-center w-full h-screen gap-3 p-8 py-6 bg-background'
      >
        <DynamicIcon
          name='Wallet'
          color={'#3b82f6'}
          size={36}
          strokeWidth={1.4}
        />
        <Text
          className='text-2xl text-text font-poppins-semibold'
        >
          FinTrack
        </Text>
      </SafeAreaView>
    )
  }
  else if (!isAuthenticated) {
    return (
      <Redirect
        href={'/loginScreen'}
      />
    )
  }
  else {
    return (
      <SafeWrapper>

        {/* blue header background */}
        <View
          className='absolute top-0 left-0 w-[120%] h-[17.75rem] bg-blue'
        >
        </View>

        {/* header section */}
        <View
          className='flex flex-row items-center justify-between w-full h-auto'
        >
          
          {/* text */}
          <View
            className='flex flex-col w-3/4 h-auto gap-1'
          >
            <Text
              className='text-white text-3xl/tight font-poppins-semibold'
            >
              Hi {user?.name}
            </Text>
            <Text
              className='text-sm/tight text-white/80 font-poppins-light'
            >
              Let's manage your money
            </Text>
          </View>

        </View>

        {/* Expenses / income cards */}
        <View
          className='flex flex-row items-center w-full h-auto gap-3 pr-3'
        >
          
          {/* expense card */}
          <ExpensesIncomeCard
            type='income'
          />

          {/* income card */}
          <ExpensesIncomeCard
            type='expenses'
          />

        </View>

        {/* pie chart */}
        <PieChartCard/>

        {/* recent transactions container */}
        <RecentTransactionContainer/>

      </SafeWrapper>
    )
  }


}

export default index