import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../screens/home/Home';
import { BOTTOM_SCREENS } from './screenNames';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
    return (
        <Tab.Navigator screenOptions={{ headerShown: false }}>
            <Tab.Screen name={BOTTOM_SCREENS.HOME} component={Home} />
        </Tab.Navigator>
    )
}

export default BottomTabNavigator;