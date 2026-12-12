import { View, Text } from 'react-native'
import React from 'react'
import { useAuthStore } from '@/stores/authStore'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Redirect } from 'expo-router'
import DynamicIcon from '@/components/ui/DynamicIcon'
import SafeWrapper from '@/components/ui/SafeWrapper'
import ProfileBtn from '@/components/ui/ProfileBtn'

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

        {/* header section */}
        <View
          className='flex flex-row items-center justify-between w-full h-auto'
        >
          
          {/* text */}
          <View
            className='flex flex-col w-3/4 h-auto gap-1'
          >
            <Text
              className='text-3xl/tight text-text font-poppins-medium'
            >
              Hi {user?.name}
            </Text>
            <Text
              className='text-sm/tight text-text font-poppins-light'
            >
              Let's manage your money
            </Text>
          </View>

          {/* account btn */}
          <ProfileBtn/>

        </View>
        
      </SafeWrapper>
    )
  }


}

export default index