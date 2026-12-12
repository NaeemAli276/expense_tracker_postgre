import { View, Text, TextInput, Pressable } from 'react-native'
import React from 'react'
import DynamicIcon from './DynamicIcon'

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
        className='absolute top-2 left-3.5 text-text/80 font-poppins-regular'
      >
        {name}
      </Text>
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        className='w-full h-auto p-2 pt-8 pb-2 border rounded-md placeholder:text-text/70 text-text font-poppins-regular pl-3.5 border-primary'   
        secureTextEntry={hide_password}  
        onPress={onPress}
      /> 
      <Pressable
        className={`${type === 'password' ? 'flex' : 'hidden'} absolute top-[1.15rem] right-4`}
        onPress={handleHidePassword}
      >
        <DynamicIcon
          name={
            hide_password
            ? 'EyeOff'
            : 'Eye'
          }
          color={'#94a3b8'}
          strokeWidth={1.2}
          size={28}
        />
      </Pressable>
    </View>
  )
}

export default TextInputField