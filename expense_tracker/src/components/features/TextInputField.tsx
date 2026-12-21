import { View, Text, TextInput, Pressable } from 'react-native'
import React from 'react'
import DynamicIcon from '../ui/DynamicIcon'

interface TextInputFieldProps {
  name: string
  value: string
  onChangeText: (text: string) => void
  placeholder: string
  hide_password?: boolean,
  type?: 'text' | 'password'
  handleHidePassword?: () => void
  onPress?: () => void
}

const TextInputField: React.FC<TextInputFieldProps> = ({
  name,
  value,
  onChangeText,
  placeholder,
  hide_password = false,
  type = 'text',
  handleHidePassword, 
  onPress
}) => {
  return (
    <View
      className='relative flex flex-col w-full h-auto '
    >
      <Text
        className='absolute top-2 left-3.5 text-dark/80 font-poppins-regular'
      >
        {name}
      </Text>
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        className='w-full h-auto p-2 pt-8 pb-2 border rounded-md placeholder:text-dark/70 text-dark font-poppins-regular pl-3.5 border-blue'   
        secureTextEntry={hide_password}  
        onPress={onPress}
      /> 
      <Pressable
        className={`${type === 'password' ? 'flex' : 'hidden'} absolute top-5 right-4`}
        onPress={handleHidePassword}
      >
        <DynamicIcon
          name={
            hide_password
            ? 'EyeOff'
            : 'Eye'
          }
          color={'#767ABC'}
          strokeWidth={1.2}
          size={24}
        />
      </Pressable>
    </View>
  )
}

export default TextInputField