import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import DynamicIcon from './DynamicIcon'
import { Link } from 'expo-router'

const ProfileBtn = () => {
    return (
        <Link
            href={'/settingsScreen'}
        >
            <View
                className='p-1.5 bg-white border-2 rounded-lg border-secondary'
            >
                <DynamicIcon
                    name='User'
                    color={'#1e3a8a'}
                    strokeWidth={1.4}
                />
            </View>
        </Link>
    )
}

export default ProfileBtn