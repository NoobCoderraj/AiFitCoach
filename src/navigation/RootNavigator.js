import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabNavigator from './BottomTabNavigator';
import loginDefault from '../screens/auth/loginDefault'
const Stack = createNativeStackNavigator();

const RootNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{headerShown:false}} initialRouteName='LoginDefault'>
                 <Stack.Screen
                    name='LoginDefault'
                    component={loginDefault}
                />
                <Stack.Screen
                    name='Maintab'
                    component={BottomTabNavigator}
                />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default RootNavigator;