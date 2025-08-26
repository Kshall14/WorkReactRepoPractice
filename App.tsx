/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainMenuScreen from './src/Screens/MainMenu'
import { SafeAreaProvider } from 'react-native-safe-area-context';
import LoginScreen from './src/Screens/AppEntry'


const Stack = createNativeStackNavigator();
function App() {
  
  return (
    <SafeAreaProvider>
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          
        />
        
        <Stack.Screen
          name="MainMenu"
          component={MainMenuScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
    </SafeAreaProvider>
    
  );
}


export default App;
