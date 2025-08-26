import React from 'react';
import { ImageBackground,StyleSheet,View } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
const backgroundImage = require('../../assets/images/mainbackground.jpg');
const MainBackground = ({children}) =>{
    return(
        <View style = {styles.backgroundStyle}>
            <ImageBackground 
            source = {backgroundImage}
            style = {styles.backgroundImage}
            >
                {children}
            </ImageBackground>
        </View>
    )
}
const styles = new StyleSheet.create({
    backgroundStyle: {
        flex: 1, 
        resizeMode: 'cover',
        width: '100%',
      },
      backgroundImage: {
        flex: 1,
        resizeMode: 'cover',
        justifyContent: 'center',
      },
});
export default MainBackground;