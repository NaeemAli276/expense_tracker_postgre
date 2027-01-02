import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { usePathname } from 'expo-router'

interface SafeWrapperProps {
    children?: any
}

const SafeWrapper: React.FC<SafeWrapperProps> = ({
    children
}) => {

    const pathname = usePathname()

    return (
        <SafeAreaView
            className={`relative flex flex-col w-full h-screen gap-4 p-6 py-6 bg-darkGray/[0.01]`}
        >
            {children}
        </SafeAreaView>
    )
}

export default SafeWrapper