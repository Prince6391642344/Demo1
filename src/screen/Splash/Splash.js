import React, { useEffect, useRef } from 'react';
import { View, StatusBar } from 'react-native';
import LottieView from 'lottie-react-native';
import myColor from '../../utils/Themes/Color';
import auth from '@react-native-firebase/auth';

const Splash = ({ navigation }) => {
  const animationRef = useRef(null);

  useEffect(() => {
    animationRef.current?.play();
  }, []);

  const handleNavigation = () => {
    const unsubscribe = auth().onAuthStateChanged((user) => {
      if (user) {
        navigation.replace('Dashboard'); 
      } else {
        navigation.replace('Login'); 
      }
    });

    return unsubscribe; 
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: myColor.primary,
      }}
    >
      <StatusBar hidden />
      <LottieView
        ref={animationRef}
        source={require('../../assets/image/SplashScreen.json')}
        autoPlay
        resizeMode="cover"
        loop={false}
        onAnimationFinish={handleNavigation}
        style={{ flex: 1, width: '100%', height: '100%' }}
      />
    </View>
  );
};

export default Splash;
