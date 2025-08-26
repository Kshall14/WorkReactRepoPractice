import React from 'react';
import {View,Text,TouchableOpacity,StyleSheet} from 'react-native';
import { useState } from 'react';
import MainBackground from '../Components/Background'

const MainMenuScreen=()=>{
    const[smackems,setCount] = useState(1);
    const handleButtonPress = ()=>{
        setCount(anything=>anything*5)
        
    };
    return(
        <View style = {{ flex: 1 }}>
        <MainBackground>
            
            <Text style = {styles.textStyle}>Welcome to my application!</Text>
            <TouchableOpacity
            style = {styles.buttonStyle} 
            onPress={handleButtonPress}>
                <Text style={styles.textStyle}>Click me</Text>
            </TouchableOpacity>
            <Text style = {styles.textStyle}>{smackems}</Text>
        </MainBackground>
        </View>
    );
}
const styles = StyleSheet.create({
    textStyle:{
        color: 'rgba(123, 228, 62, 1)',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize:30,
    },
    buttonStyle:{
        color: 'rgba(192, 162, 26, 1)',
        alignItems: 'center',
    }
})
export default MainMenuScreen;