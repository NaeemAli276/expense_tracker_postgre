import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import DynamicIcon from '@/components/ui/DynamicIcon'

const _layout = () => {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#3b82f6',
                tabBarStyle: {
                    paddingVertical: 4 * 2,
                    paddingTop: 4 * 3,
                    flex: 1
                }
            }}
        >
            <Tabs.Screen
                name='index'
                options={{
                    title: 'Home',
                    tabBarIcon: ({color, focused}) => (
                        <DynamicIcon
                            name='Home'
                            color={focused ? color : '#94a3b8'}
                        />
                    )
                }}
            />
            <Tabs.Screen
                name='transactions'
            />
            <Tabs.Screen
                name='stats'
            />
            <Tabs.Screen
                name='settingsScreen'
            />
        </Tabs>
    )
}

export default _layout