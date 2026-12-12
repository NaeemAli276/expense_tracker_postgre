import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

interface SafeWrapperProps {
    children?: any
}

const SafeWrapper: React.FC<SafeWrapperProps> = ({
    children
}) => {
    return (
        <SafeAreaView
            className='w-full h-screen p-8 py-6 bg-background'
        >
            {children}
        </SafeAreaView>
    )
}

export default SafeWrapper