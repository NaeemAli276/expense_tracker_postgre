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
                    height: 4 * 20,
                    paddingTop: 4 * 2,
                    display: 'flex',
                    alignItems: 'center'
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
                            strokeWidth={1.2}
                        />
                    )
                }}
            />
            <Tabs.Screen
                name='transactions'
                options={{
                    title: 'Transactions',
                    tabBarIcon: ({color, focused}) => (
                        <DynamicIcon
                            name='SquareText'
                            color={focused ? color : '#94a3b8'}
                            strokeWidth={1.2}
                        />
                    )
                }}
            />
            <Tabs.Screen
                name='stats'
                options={{
                    title: 'Stats',
                    tabBarIcon: ({color, focused}) => (
                        <DynamicIcon
                            name='ChartColumnBig'
                            color={focused ? color : '#94a3b8'}
                            strokeWidth={1.2}
                        />
                    )
                }}
            />
            <Tabs.Screen
                name='settingsScreen'
                options={{
                    title: 'Settings',
                    tabBarIcon: ({color, focused}) => (
                        <DynamicIcon
                            name='Settings'
                            color={focused ? color : '#94a3b8'}
                            strokeWidth={1.2}
                        />
                    )
                }}
            />
        </Tabs>
    )
}

export default _layout