import React from "react";
import { View } from 'react-native'
import { NavigationContainer } from "@react-navigation/native";

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OnBoarding from "../screens/OnBoarding/OnBoarding";
import TaskManager from "../screens/TaskManager/TaskManager";
import {  navigationRef } from './RootNavigation';


const Stack = createNativeStackNavigator();

class StackNavigator extends React.Component {
render() {

        return (
            <View style={{ flex: 1 }}>
                <NavigationContainer ref={navigationRef}>
                    <Stack.Navigator
                        initialRouteName="OnBoarding">
         <Stack.Screen name={"OnBoarding"} component={OnBoarding} options={{ headerShown: false }} />
                       <Stack.Screen
                            name='TaskManager'
                            component={TaskManager}
                            options={{ headerShown: false }}
                        />

                     </Stack.Navigator>
                </NavigationContainer>

            </View>
        )
    }
}

export default StackNavigator;