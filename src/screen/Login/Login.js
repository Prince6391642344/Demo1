import React, { useEffect, useRef } from 'react';
import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Platform,
  TextInput,
  ScrollView,
  Animated,
  Alert,
  ActivityIndicator,
} from 'react-native';
import Ionicon from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import myClors from '../../utils/Themes/Color';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import AsyncStorage from '@react-native-async-storage/async-storage';
import auth from '@react-native-firebase/auth';

const Login = ({ navigation }) => {
  const slideAnim = useRef(new Animated.Value(-50)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [showPassword, setShowPassword] = React.useState(false);
  const [googleLoading, setGoogleLoading] = React.useState(false);
  const [Email, setEmail] = React.useState('');
  const [Password, setPassword] = React.useState('');
  const [emailError, setEmailError] = React.useState('');
  const [passwordError, setPasswordError] = React.useState('');
  const [authError, setAuthError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '824230985709-cf13sl0c9iabcqassmtm04b6d7oavbtd.apps.googleusercontent.com',
      offlineAccess: true,
    });
  }, []);

  const handleGoogleLogin = async () => {
    try {
      setGoogleLoading(true);
      setAuthError('');

      // Check if Play Services are available
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });

      // Sign in with Google
      const userInfo = await GoogleSignin.signIn();

      if (!userInfo || !userInfo.idToken) {
        Alert.alert('Error', 'Failed to get authentication token from Google');
        return;
      }

      // Create Firebase credential with Google token
      const googleCredential = auth.GoogleAuthProvider.credential(
        userInfo.idToken,
      );

      // Sign in to Firebase with Google credential
      const userCredential = await auth().signInWithCredential(
        googleCredential,
      );

      if (userCredential.user) {
        await AsyncStorage.setItem('userToken', userCredential.user.uid);
        Alert.alert('Success', 'Google sign-in successful!');
        navigation.replace('Dashboard');
      }
    } catch (error) {
      console.error('Google sign-in error:', error);

      // Handle specific Google Sign-In errors
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        console.log('Google sign-in was cancelled by user');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        Alert.alert('Please wait', 'Google sign-in is already in progress.');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        Alert.alert('Error', 'Google Play Services not available or outdated.');
      } else {
        Alert.alert(
          'Sign-In Error',
          'Unable to sign in with Google. Please try again.',
        );
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  // Email/Password Login
  const handleAuth = async () => {
    setEmailError('');
    setPasswordError('');
    setAuthError('');
    let isValid = true;

    if (!Email) {
      setEmailError('Email is required!');
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(Email)) {
      setEmailError('Please enter a valid email address.');
      isValid = false;
    }

    if (!Password) {
      setPasswordError('Password is required!');
      isValid = false;
    } else if (Password.length < 6) {
      setPasswordError('Password must be at least 6 characters long.');
      isValid = false;
    }

    if (!isValid) return;

    setLoading(true);
    try {
      const userCredential = await auth().signInWithEmailAndPassword(
        Email.trim(),
        Password,
      );

      if (userCredential.user) {
        await AsyncStorage.setItem('userToken', userCredential.user.uid);
        navigation.replace('Dashboard');
      }
    } catch (error) {
      console.error('Login error:', error);
      if (error.code === 'auth/user-not-found') {
        setAuthError('No account found with this email address.');
      } else if (error.code === 'auth/wrong-password') {
        setAuthError('Incorrect password. Please try again.');
      } else if (error.code === 'auth/invalid-email') {
        setAuthError('Invalid email address format.');
      } else if (error.code === 'auth/user-disabled') {
        setAuthError('This account has been disabled.');
      } else {
        setAuthError(error.message || 'Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Forgot Password
  const handleForgotPassword = async () => {
    if (!Email) {
      setEmailError('Please enter your email address to reset your password.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(Email)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      await auth().sendPasswordResetEmail(Email.trim());
      Alert.alert(
        'Check Your Email',
        `A password reset link has been sent to ${Email.trim()}.`,
        [{ text: 'OK', onPress: () => setEmail('') }],
      );
    } catch (error) {
      console.error('Password reset error:', error);
      if (error.code === 'auth/user-not-found') {
        setAuthError('No account found with this email address.');
      } else if (error.code === 'auth/invalid-email') {
        setAuthError('Invalid email address format.');
      } else {
        setAuthError(
          error.message || 'Failed to send reset email. Please try again.',
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.containerlogo}>
            <Animated.Text
              style={[
                styles.title,
                { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
              ]}
            >
              Welcome to JoyLify
            </Animated.Text>
          </View>
          <TouchableOpacity
            style={[
              styles.GoogleButton,
              googleLoading && styles.disabledButton,
            ]}
            onPress={handleGoogleLogin}
            disabled={googleLoading || loading} 
          >
            {googleLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <Ionicon name="logo-google" size={21} color="white" />
                <Text style={styles.googleText}>Login with Google</Text>
              </>
            )}
          </TouchableOpacity>

          <View style={styles.separatorContainer}>
            <View style={styles.separatorLine} />
            <Text style={styles.separatorText}>Or</Text>
            <View style={styles.separatorLine} />
          </View>

          <View style={styles.inputContainer}>
            <Ionicon name="mail-outline" size={20} color="#000" />
            <TextInput
              placeholder="Email"
              placeholderTextColor={'#888'}
              style={styles.input}
              autoCapitalize="none"
              keyboardType="email-address"
              value={Email}
              onChangeText={text => {
                setEmail(text);
                setEmailError('');
                setAuthError('');
              }}
              editable={!loading}
            />
          </View>
          {emailError ? (
            <Text style={styles.errorText}>{emailError}</Text>
          ) : null}

          <View style={styles.inputContainer}>
            <Ionicon name="lock-closed-outline" size={20} color="#000" />
            <TextInput
              placeholder="Password"
              placeholderTextColor={'#888'}
              style={styles.input}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              value={Password}
              onChangeText={text => {
                setPassword(text);
                setPasswordError('');
                setAuthError('');
              }}
              editable={!loading}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={{ position: 'absolute', right: 10 }}
              disabled={loading}
            >
              <Ionicon
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={22}
                color="#000"
              />
            </TouchableOpacity>
          </View>
          {passwordError ? (
            <Text style={styles.errorText}>{passwordError}</Text>
          ) : null}

          <TouchableOpacity
            style={{ marginBottom: 20, alignSelf: 'flex-end' }}
            onPress={handleForgotPassword}
            disabled={loading}
          >
            <Text style={{ color: '#a8a8a8ff', fontSize: 14 }}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.authButton, loading && styles.disabledButton]}
            onPress={handleAuth}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.authButtonText}>Login</Text>
            )}
          </TouchableOpacity>

          {authError ? (
            <Text style={[styles.errorText, { textAlign: 'center' }]}>
              {authError}
            </Text>
          ) : null}

          <View style={styles.footerContainer}>
            <Text style={{ color: '#888', fontSize: 14 }}>
              Don't have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.linkText}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  containerlogo: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: myClors.primary,
  },
  GoogleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: myClors.primary,
    borderRadius: 10,
    width: '100%',
    height: 50,
    marginBottom: 20,
    paddingHorizontal: 15,
  },
  disabledButton: {
    opacity: 0.6,
  },
  googleText: {
    marginLeft: 10,
    fontSize: 16,
    color: 'white',
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: 20,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#dedede',
  },
  separatorText: {
    color: '#888',
    fontSize: 14,
    fontWeight: '500',
    marginHorizontal: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 10,
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
  },
  input: {
    fontSize: 16,
    color: myClors.black,
    flex: 1,
    paddingLeft: 10,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  authButton: {
    backgroundColor: myClors.primary,
    borderRadius: 10,
    width: '100%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  authButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  linkText: {
    color: myClors.primary,
    fontSize: 14,
    fontWeight: '500',
  },
});
