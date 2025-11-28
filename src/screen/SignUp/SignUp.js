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
  ActivityIndicator,
  Alert,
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

const SignUp = ({ navigation }) => {
  const slideAnim = useRef(new Animated.Value(-50)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [showPassword, setShowPassword] = React.useState(false);
  const [googleLoading, setGoogleLoading] = React.useState(false);
  const [Name, setName] = React.useState('');
  const [Email, setEmail] = React.useState('');
  const [Password, setPassword] = React.useState('');
  const [nameError, setNameError] = React.useState('');
  const [emailError, setEmailError] = React.useState('');
  const [passwordError, setPasswordError] = React.useState('');
  const [authError, setAuthError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  // Animation on load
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

  const handleGoogleSignUp = async () => {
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
        Alert.alert('Success', 'Google sign-up successful!');
        navigation.replace('Home');
      }
    } catch (error) {
      console.log('Google SignUp Error:', error);

      // Handle specific Google Sign-In errors
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        // User cancelled the login flow - no need to show error
        console.log('Google sign-up was cancelled by user');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        Alert.alert('Please wait', 'Google sign-up is already in progress.');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        Alert.alert('Error', 'Google Play Services not available or outdated.');
      } else {
        // For other errors, show a generic message
        Alert.alert(
          'Sign-Up Error',
          'Unable to sign up with Google. Please try again.',
        );
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  // Email/Password Sign-Up
  const handleSignUp = async () => {
    setNameError('');
    setEmailError('');
    setPasswordError('');
    setAuthError('');
    let isValid = true;

    if (!Name) {
      setNameError('Name is required!');
      isValid = false;
    } else if (Name.trim().length < 2) {
      setNameError('Name must be at least 2 characters long.');
      isValid = false;
    }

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
      const userCredential = await auth().createUserWithEmailAndPassword(
        Email.trim(),
        Password,
      );

      if (userCredential.user) {
        // Update profile with display name
        await userCredential.user.updateProfile({
          displayName: Name.trim(),
        });

        // Send email verification
        await userCredential.user.sendEmailVerification();

        await AsyncStorage.setItem('userToken', userCredential.user.uid);

        Alert.alert(
          'Success',
          'Account created successfully! Please check your email for verification.',
          [{ text: 'OK', onPress: () => navigation.replace('Dashboard') }],
        );
      }
    } catch (error) {
      console.error('SignUp error:', error);
      if (error.code === 'auth/email-already-in-use') {
        setAuthError('An account with this email already exists.');
      } else if (error.code === 'auth/invalid-email') {
        setAuthError('Invalid email address format.');
      } else if (error.code === 'auth/weak-password') {
        setAuthError(
          'Password is too weak. Please choose a stronger password.',
        );
      } else if (error.code === 'auth/network-request-failed') {
        setAuthError('Network error. Please check your connection.');
      } else {
        setAuthError(error.message || 'Sign-up failed. Please try again.');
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
        keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.containerlogo}>
            <Animated.Text
              style={[
                styles.title,
                { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
              ]}
            >
              Create Account
            </Animated.Text>
          </View>

          <TouchableOpacity
            style={[
              styles.GoogleButton,
              googleLoading && styles.disabledButton,
            ]}
            onPress={handleGoogleSignUp}
            disabled={googleLoading || loading}
          >
            {googleLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <Ionicon name="logo-google" size={21} color="white" />
                <Text style={styles.googleText}>Sign Up with Google</Text>
              </>
            )}
          </TouchableOpacity>

          {/* Email/Password Sign-Up Button */}
          <TouchableOpacity
            style={[styles.authButton, loading && styles.disabledButton]}
            onPress={handleSignUp}
            disabled={loading || googleLoading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.authButtonText}>Sign Up</Text>
            )}
          </TouchableOpacity>

          <View style={styles.separatorContainer}>
            <View style={styles.separatorLine} />
            <Text style={styles.separatorText}>Or</Text>
            <View style={styles.separatorLine} />
          </View>

          <View style={styles.inputContainer}>
            <Ionicon name="person-outline" size={20} color="#000" />
            <TextInput
              placeholder="Full Name"
              placeholderTextColor="#888"
              style={styles.input}
              autoCapitalize="words"
              value={Name}
              onChangeText={text => {
                setName(text);
                setNameError('');
                setAuthError('');
              }}
              editable={!loading}
            />
          </View>
          {nameError ? <Text style={styles.errorText}>{nameError}</Text> : null}

          <View style={styles.inputContainer}>
            <Ionicon name="mail-outline" size={20} color="#000" />
            <TextInput
              placeholder="Email"
              placeholderTextColor="#888"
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
              placeholderTextColor="#888"
              style={styles.input}
              secureTextEntry={!showPassword}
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
            style={[styles.authButton, loading && styles.disabledButton]}
            onPress={handleSignUp}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.authButtonText}>Sign Up</Text>
            )}
          </TouchableOpacity>

          {authError ? (
            <Text
              style={[
                styles.errorText,
                { textAlign: 'center', marginBottom: 15 },
              ]}
            >
              {authError}
            </Text>
          ) : null}

          <View style={styles.footerContainer}>
            <Text style={{ color: '#888', fontSize: 14 }}>
              Already have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.linkText}>Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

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
  },
  disabledButton: {
    opacity: 0.6,
  },
  googleText: {
    marginLeft: 10,
    fontSize: 16,
    color: 'white',
    fontWeight: '500',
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
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  input: {
    fontSize: 16,
    color: myClors.black,
    paddingLeft: 10,
    flex: 1,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    alignSelf: 'flex-start',
    marginLeft: 5,
  },
  authButton: {
    backgroundColor: myClors.primary,
    borderRadius: 10,
    width: '100%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 15,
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

export default SignUp;
