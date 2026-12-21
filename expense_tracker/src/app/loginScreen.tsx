import { View, Text } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import TextInputField from '../components/features/TextInputField'
import CheckboxInput from '../components/features/CheckboxInput'
import DynamicIcon from '@/components/ui/DynamicIcon'
import SubmitBtn from '@/components/ui/SubmitBtn'
import { Link } from 'expo-router' 

const loginScreen = () => {
  
  const [form_details, set_form_details] = useState({
    email: '',
    password: '',
    remember_me: false
  })

  const [hide_password, set_hide_password] = useState(false)
    
  const [error, set_error] = useState('')

  return (
    <SafeAreaView
      className='relative flex flex-col w-full h-screen gap-16 p-8 bg-background'
    >

      <View className='absolute top-0 left-0 h-[38%] w-[29rem] bg-blue'></View>

      <View
        className='flex flex-col w-full h-auto gap-8'
      >
        <View
          className='flex flex-row items-center w-auto gap-2 bg-background'
        >
          <DynamicIcon
            name='Wallet'
            color={'#fff'}
            size={28}
            strokeWidth={1.4}
          />
          <Text
            className='text-2xl text-white font-poppins-semibold'
          >
            FinTrack
          </Text>
        </View>
        <View
          className='flex flex-col gap-2'
        >
          <Text
            className='text-3xl text-white font-poppins-semibold'
          >
            Sign in to your account
          </Text>
          <Text
            className='font-poppins-regular text-white/70'
          >
            Sign into your account to view your expenses
          </Text>
        </View>
      </View>

      {/* input fields */}
      <View
        className='flex flex-col w-full h-auto gap-8'
      >
        <TextInputField
          name='Email'
          placeholder='Enter your email...'
          value={form_details.email}
          onChangeText={(text: string) => set_form_details({ ...form_details, email: text })}
          onPress={() => set_error('')}
        />
        <TextInputField
          name='Password'
          placeholder='Enter your password...'
          value={form_details.password}
          hide_password={hide_password}
          onChangeText={(text: string) => set_form_details({ ...form_details, password: text })}
          type='password'
          onPress={() => set_error('')}
          handleHidePassword={() => set_hide_password(!hide_password)}
        />
        <CheckboxInput
          isClicked={form_details.remember_me}
          onPress={() => set_form_details({ ...form_details, remember_me: !form_details.remember_me })}
          name='remember me'
        />
      </View>

      <View
        className='flex flex-col items-center w-full h-auto gap-4'
      >
        <Text
          className='text-rose-400'
        >
          {error}
        </Text>
        <SubmitBtn
          name='Sign In'
          onPress={() => {}}
        />
        <Link
          href={'/registerScreen'}
        >
          <Text
            className='text-dark/50 font-poppins-regular'
          >
            Don't have an account? Create one
          </Text>
        </Link>
      </View>

    </SafeAreaView>
  )
}

export default loginScreen