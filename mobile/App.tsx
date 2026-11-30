import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import { Link } from 'expo-router';
import style from './style';
import { Background } from 'expo-router/build/react-navigation/index.js';

export default function App() {

  return (

    <View style={[style.container, {backgroundColor: '#96d1aa', justifyContent: 'center', alignItems:'center'}]}>
      <Image source={require('./assets/home-screen-background.png')} resizeMode='cover' style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}/>
      <View style ={{justifyContent: 'center', alignItems: 'center'}}>
        <Text style={{fontSize: 35, fontWeight: 'bold', color:'#112f2c'}}>Stress Manager</Text>
      </View>
      
      <StatusBar style="light" />
      <Link href="/checkin" asChild>
        <Pressable style={style.homeButton}>
          <Text style={style.buttonText}>Check-in Page</Text>
        </Pressable>
      </Link>
    </View>
  );
}
