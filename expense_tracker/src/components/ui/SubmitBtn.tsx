import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'

interface SubmitBtnProps {
    name: string
    onPress: () => void
}

const SubmitBtn: React.FC<SubmitBtnProps> = ({
    name,
    onPress
}) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            className='flex items-center w-full h-auto p-3 rounded-md bg-primary '
        >
            <Text
                className='text-xl font-poppins-semibold text-background'
            >
                {name}
            </Text>
        </TouchableOpacity>
    )
}

export default SubmitBtn