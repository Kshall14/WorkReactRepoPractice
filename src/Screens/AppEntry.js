import React from "react";
import { View, Text, Button, TextInput,StyleSheet } from "react-native";
import { Formik } from 'formik';
import * as Yup from 'yup';
import MainBackground from '../Components/Background'
import { getAuth, signInWithEmailAndPassword } from '@react-native-firebase/auth';
//Validation Schema
const LoginSchema = Yup.object().shape({
    username: Yup.string().email('Invalid email format').required('email is required'),
    password: Yup.string()
        .min(4, 'Password must be atleast 4 characters long')
        .required('Password Required'),
    //email: Yup.email()
});
const LoginScreen = ({navigation}) => {
    const handleLogin = async (values) => {
        //handle login, will add to firebase later
        //alert(`Username: ${values.username} \n ${values.password}`);
        const auth = getAuth();
        try{
            const userCredentials = await signInWithEmailAndPassword(auth,values.username,values.password)
            alert("Login successful!");
            navigation.navigate("MainMenu");
        }catch(error){
            alert(error.message);
        }
    };
    return (
        <MainBackground>
            <Text style = {styles.title}>Please Sign in!</Text>
            <Formik
                initialValues={{ username: '', password: '' }}//set initial values
                validationSchema={LoginSchema}//attatch yup
                onSubmit={handleLogin}//execute submit function from above
            >
                {(formikProps) => {
                    const handleChange = formikProps.handleChange;
                    const handleSubmit = formikProps.handleSubmit;
                    const values = formikProps.values;
                    const errors = formikProps.errors;

                    return (
                        <View>
                            <TextInput
                            placeholder="Enter Username"
                            placeholderTextColor="orange"
                            style = {styles.input}
                            onChangeText={handleChange('username')}
                            value = {values.username}
                            />
                            {errors.username && <Text style={styles.error}>{errors.username}</Text>}
                            
                            <TextInput
                            placeholder = "Enter Password"
                            placeholderTextColor="orange"
                            style = {styles.input}
                            onChangeText = {handleChange('password')}
                            value = {values.password}
                            />
                            {errors.password && <Text style={styles.error}>{errors.password}</Text>}
                            
                            <Button title="Login" onPress={handleSubmit} />
                            <Button title="Logout" onPress={() => navigation.navigate('MainMenu')} />
                            <Button title="SignInTest" onPress={()=>handleLogin(values)} />
                        </View>
                    );
                }}
            </Formik>
        </MainBackground>
    );

};
const styles = StyleSheet.create({
    title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#62e62eff'
  },
  input: {
    borderWidth: 1,
    borderColor: '#62e62eff',
    marginBottom: 10,
    padding: 10,
    borderRadius: 4,
    color: '#81c725ff'
  },
  error: {
    color: '#81c725ff',
    marginBottom: 10,
  },
});
export default LoginScreen;