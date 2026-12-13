import { View, Text, Pressable } from 'react-native'
import React from 'react'
import DynamicIcon from '../ui/DynamicIcon'

interface CheckboxInputProps {
    isClicked: boolean
    onPress: () => void
    name: string
}

const CheckboxInput: React.FC<CheckboxInputProps> = ({
    isClicked,
    onPress,
    name
}) => {
    return (
        <Pressable
            className='flex flex-row items-center justify-start w-auto h-auto gap-3'
            onPress={onPress}
        >
            <View
                className={`${isClicked ? 'bg-primary' : 'bg-background'} border rounded-md size-5 border-primary flex items-center justify-center`}
            >
                {
                    isClicked
                    &&  <DynamicIcon
                            name='Check'
                            size={14}
                            color={'#ffffff'}
                        />
                }
            </View>
            <Text
                className='text-sm font-poppins-regular text-text/70'
            >
                {name}
            </Text>
        </Pressable>
    )
}

export default CheckboxInput