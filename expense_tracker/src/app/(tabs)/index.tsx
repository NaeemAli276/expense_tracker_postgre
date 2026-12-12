import { View, Text } from 'react-native'
import React from 'react'
import { useAuthStore } from '@/stores/authStore'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Redirect } from 'expo-router'
import DynamicIcon from '@/components/ui/DynamicIcon'

const index = () => {
  
  const { isLoading, isAuthenticated } = useAuthStore()

  if (isLoading) {
    return (
      <SafeAreaView
        className='flex flex-row items-center justify-center w-full h-screen gap-2 p-8 py-6 bg-background'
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
      <SafeAreaView>
        
      </SafeAreaView>
    )
  }


}

export default index