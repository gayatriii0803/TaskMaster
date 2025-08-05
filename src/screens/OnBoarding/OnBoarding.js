import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Platform,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import auth from '@react-native-firebase/auth';
import { ToastAndroid } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles, { theme } from './OnBoardingStyles';

// Move screen components outside to prevent re-creation
const WelcomeScreen = ({ onNext }) => (
  <SafeAreaView style={styles.container}>
    <StatusBar backgroundColor={theme.primary} barStyle="light-content" />
    <View style={styles.welcomeContainer}>
      <View style={styles.backgroundShapes}>
        <View style={[styles.shape, styles.shape1]} />
        <View style={[styles.shape, styles.shape2]} />
        <View style={[styles.shape, styles.shape3]} />
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.iconContainer}>
          <Icon name="check" size={wp('12%')} color={theme.white} />
          <View style={styles.sparkle1}>
            <Icon name="star" size={wp('3%')} color="#FFD700" />
          </View>
          <View style={styles.sparkle2}>
            <Icon name="star" size={wp('2%')} color="#FFD700" />
          </View>
          <View style={styles.sparkle3}>
            <Icon name="star" size={wp('2.5%')} color="#FFD700" />
          </View>
        </View>

        <Text style={styles.welcomeTitle}>Get things done.</Text>
        <Text style={styles.welcomeSubtitle}>
          Simplify your workflow and{'\n'}Maximize your output
        </Text>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={onNext}
        >
          <Icon name="arrow-forward" size={wp('6%')} color={theme.primary} />
        </TouchableOpacity>
      </View>
    </View>
  </SafeAreaView>
);

const SignUpScreen = ({
  signUpEmail,
  setSignUpEmail,
  signUpPassword,
  setSignUpPassword,
  confirmPassword,
  setConfirmPassword,
  showSignUpPassword,
  setShowSignUpPassword,
  showConfirmPassword,
  setShowConfirmPassword,
  handleSignUp,
  loading,
  onSwitchToLogin
}) => (
  <SafeAreaView style={styles.authContainer}>
    <StatusBar backgroundColor={theme.white} barStyle="dark-content" />

    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.keyboardAvoidingView}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.authContent}>
          <View style={styles.authIconContainer}>
            <Icon name="check" size={wp('10%')} color={theme.white} />
            <View style={styles.authSparkle1}>
              <Icon name="star" size={wp('2.5%')} color="#FFD700" />
            </View>
            <View style={styles.authSparkle2}>
              <Icon name="star" size={wp('2%')} color="#FFD700" />
            </View>
          </View>

          <Text style={styles.authTitle}>Let's get started!</Text>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Email address"
              placeholderTextColor={theme.gray}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={signUpEmail}
              onChangeText={setSignUpEmail}
            />

            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.input, styles.passwordInput]}
                placeholder="Password"
                placeholderTextColor={theme.gray}
                secureTextEntry={!showSignUpPassword}
                value={signUpPassword}
                onChangeText={setSignUpPassword}
                returnKeyType="next"
                autoCorrect={false}
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowSignUpPassword(!showSignUpPassword)}
              >
                <Icon
                  name={showSignUpPassword ? "visibility" : "visibility-off"}
                  size={wp('5%')}
                  color={theme.gray}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.input, styles.passwordInput]}
                placeholder="Confirm Password"
                placeholderTextColor={theme.gray}
                secureTextEntry={!showConfirmPassword}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                returnKeyType="done"
                autoCorrect={false}
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <Icon
                  name={showConfirmPassword ? "visibility" : "visibility-off"}
                  size={wp('5%')}
                  color={theme.gray}
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.signUpButton, loading && styles.disabledButton]}
            onPress={handleSignUp}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Creating Account...' : 'Sign up'}
            </Text>
          </TouchableOpacity>

          <View style={styles.loginPrompt}>
            <Text style={styles.promptText}>Already have an account? </Text>
            <TouchableOpacity onPress={onSwitchToLogin}>
              <Text style={styles.linkText}>Log in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>
);

const LoginScreen = ({
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  showLoginPassword,
  setShowLoginPassword,
  handleLogin,
  handleForgotPassword,
  loading,
  onSwitchToSignUp
}) => (
  <SafeAreaView style={styles.authContainer}>
    <StatusBar backgroundColor={theme.white} barStyle="dark-content" />

    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.keyboardAvoidingView}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.authContent}>
          <View style={styles.authIconContainer}>
            <Icon name="check" size={wp('10%')} color={theme.white} />
            <View style={styles.authSparkle1}>
              <Icon name="star" size={wp('2.5%')} color="#FFD700" />
            </View>
            <View style={styles.authSparkle2}>
              <Icon name="star" size={wp('2%')} color="#FFD700" />
            </View>
          </View>

          <Text style={styles.authTitle}>Welcome back!</Text>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Email address"
              placeholderTextColor={theme.gray}
              value={loginEmail}
              onChangeText={setLoginEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
            />

            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.input, styles.passwordInput]}
                placeholder="Password"
                placeholderTextColor={theme.gray}
                secureTextEntry={!showLoginPassword}
                value={loginPassword}
                onChangeText={setLoginPassword}
                returnKeyType="done"
                autoCorrect={false}
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowLoginPassword(!showLoginPassword)}
              >
                <Icon
                  name={showLoginPassword ? "visibility" : "visibility-off"}
                  size={wp('5%')}
                  color={theme.gray}
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.forgotPasswordButton}
              onPress={handleForgotPassword}
            >
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.signUpButton, loading && styles.disabledButton]}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Signing In...' : 'Log in'}
            </Text>
          </TouchableOpacity>

          <View style={styles.loginPrompt}>
            <Text style={styles.promptText}>Don't have an account? </Text>
            <TouchableOpacity onPress={onSwitchToSignUp}>
              <Text style={styles.linkText}>Get started!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>
);

const OnBoarding = () => {
  const [currentScreen, setCurrentScreen] = useState(1);
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const handleSocialLogin = (platform) => {
    Alert.alert('Social Login', `Continue with ${platform}?`);
  };

  const handleForgotPassword = useCallback(async () => {
    if (!loginEmail) {
      ToastAndroid.show('Please enter your email address first', ToastAndroid.SHORT);
      return;
    }

    try {
      await auth().sendPasswordResetEmail(loginEmail);
      ToastAndroid.show('Password reset email sent! Check your inbox.', ToastAndroid.LONG);
    } catch (error) {
      let errorMessage = 'Failed to send reset email. Please try again.';

      if (error.code === 'auth/user-not-found') {
        errorMessage = 'No user found with this email address.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email address.';
      }

      ToastAndroid.show(errorMessage, ToastAndroid.LONG);
    }
  }, [loginEmail]);

  const handleSignUp = useCallback(async () => {
    if (!signUpEmail || !signUpPassword || !confirmPassword) {
      ToastAndroid.show('Please fill in all fields', ToastAndroid.SHORT);
      return;
    }

    if (signUpPassword !== confirmPassword) {
      ToastAndroid.show('Passwords do not match', ToastAndroid.SHORT);
      return;
    }

    setLoading(true);
    try {
      await auth().createUserWithEmailAndPassword(signUpEmail, signUpPassword);
      ToastAndroid.show('Account created successfully!', ToastAndroid.LONG);
      navigation.navigate('TaskManager');
    } catch (error) {
      let errorMessage = 'Something went wrong. Please try again.';

      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'That email address is already in use!';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'That email address is invalid!';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'Password should be at least 6 characters!';
      }

      ToastAndroid.show(errorMessage, ToastAndroid.LONG);
    } finally {
      setLoading(false);
    }
  }, [signUpEmail, signUpPassword, confirmPassword, navigation]);

  const handleLogin = useCallback(async () => {
    if (!loginEmail || !loginPassword) {
      ToastAndroid.show('Please fill in all fields', ToastAndroid.SHORT);
      return;
    }

    setLoading(true);
    try {
      await auth().signInWithEmailAndPassword(loginEmail, loginPassword);
      ToastAndroid.show('Welcome back!', ToastAndroid.SHORT);
      navigation.navigate('TaskManager');
    } catch (error) {
      let errorMessage = 'Invalid email or password. Please try again.';

      if (error.code === 'auth/user-not-found') {
        errorMessage = 'No user found with this email address.';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Incorrect password.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Invalid email address.';
      } else if (error.code === 'auth/user-disabled') {
        errorMessage = 'This account has been disabled.';
      }

      ToastAndroid.show(errorMessage, ToastAndroid.LONG);
    } finally {
      setLoading(false);
    }
  }, [loginEmail, loginPassword, navigation]);

  return (
    <View style={{ flex: 1 }}>
      {currentScreen === 1 && (
        <WelcomeScreen onNext={() => setCurrentScreen(2)} />
      )}
      {currentScreen === 2 && (
        <SignUpScreen
          signUpEmail={signUpEmail}
          setSignUpEmail={setSignUpEmail}
          signUpPassword={signUpPassword}
          setSignUpPassword={setSignUpPassword}
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
          showSignUpPassword={showSignUpPassword}
          setShowSignUpPassword={setShowSignUpPassword}
          showConfirmPassword={showConfirmPassword}
          setShowConfirmPassword={setShowConfirmPassword}
          handleSignUp={handleSignUp}
          loading={loading}
          onSwitchToLogin={() => setCurrentScreen(3)}
        />
      )}
      {currentScreen === 3 && (
        <LoginScreen
          loginEmail={loginEmail}
          setLoginEmail={setLoginEmail}
          loginPassword={loginPassword}
          setLoginPassword={setLoginPassword}
          showLoginPassword={showLoginPassword}
          setShowLoginPassword={setShowLoginPassword}
          handleLogin={handleLogin}
          handleForgotPassword={handleForgotPassword}
          loading={loading}
          onSwitchToSignUp={() => setCurrentScreen(2)}
        />
      )}

      {/* Navigation Dots */}
      <View style={styles.navigationContainer}>
        {[1, 2, 3].map((screen) => (
          <TouchableOpacity
            key={screen}
            style={[
              styles.navDot,
              currentScreen === screen && styles.activeDot
            ]}
            onPress={() => setCurrentScreen(screen)}
          />
        ))}
      </View>
    </View>
  );
};

export default OnBoarding;