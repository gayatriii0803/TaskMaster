import { StyleSheet, Platform } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

export const theme = {
  primary: '#6366F1',
  primaryLight: '#8B5FFF',
  secondary: '#F8FAFC',
  white: '#FFFFFF',
  gray: '#64748B',
  lightGray: '#F1F5F9',
  dark: '#1E293B',
  facebook: '#4267B2',
  google: '#DB4437',
  apple: '#000000',
};

const styles = StyleSheet.create({
  // Welcome Screen Styles
  container: {
    flex: 1,
    backgroundColor: theme.primary,
  },
  welcomeContainer: {
    flex: 1,
    position: 'relative',
  },
  backgroundShapes: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  shape: {
    position: 'absolute',
    backgroundColor: theme.primaryLight,
    borderRadius: wp('20%'),
  },
  shape1: {
    width: wp('40%'),
    height: wp('40%'),
    bottom: -wp('10%'),
    left: -wp('10%'),
    opacity: 0.3,
  },
  shape2: {
    width: wp('60%'),
    height: wp('60%'),
    bottom: -wp('20%'),
    right: -wp('20%'),
    opacity: 0.2,
  },
  shape3: {
    width: wp('30%'),
    height: wp('30%'),
    top: hp('10%'),
    right: wp('10%'),
    opacity: 0.1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp('8%'),
  },
  iconContainer: {
    width: wp('20%'),
    height: wp('20%'),
    backgroundColor: theme.primaryLight,
    borderRadius: wp('5%'),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp('4%'),
    position: 'relative',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  sparkle1: {
    position: 'absolute',
    top: -wp('2%'),
    right: -wp('2%'),
  },
  sparkle2: {
    position: 'absolute',
    bottom: -wp('1%'),
    left: -wp('1%'),
  },
  sparkle3: {
    position: 'absolute',
    top: wp('3%'),
    left: -wp('3%'),
  },
  welcomeTitle: {
    fontSize: wp('8%'),
    fontWeight: 'bold',
    color: theme.white,
    textAlign: 'center',
    marginBottom: hp('2%'),
  },
  welcomeSubtitle: {
    fontSize: wp('4%'),
    color: theme.white,
    textAlign: 'center',
    opacity: 0.8,
    lineHeight: wp('6%'),
    marginBottom: hp('6%'),
  },
  nextButton: {
    width: wp('15%'),
    height: wp('15%'),
    backgroundColor: theme.white,
    borderRadius: wp('7.5%'),
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },

  // Auth Screens Styles
  authContainer: {
    flex: 1,
    backgroundColor: theme.white,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  authContent: {
    paddingHorizontal: wp('8%'),
    paddingVertical: hp('4%'),
  },
  authIconContainer: {
    width: wp('15%'),
    height: wp('15%'),
    backgroundColor: theme.primary,
    borderRadius: wp('4%'),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: hp('3%'),
    position: 'relative',
  },
  authSparkle1: {
    position: 'absolute',
    top: -wp('1.5%'),
    right: -wp('1.5%'),
  },
  authSparkle2: {
    position: 'absolute',
    bottom: -wp('1%'),
    left: -wp('2%'),
  },
  authTitle: {
    fontSize: wp('7%'),
    fontWeight: 'bold',
    color: theme.dark,
    textAlign: 'center',
    marginBottom: hp('4%'),
  },
  inputContainer: {
    marginBottom: hp('3%'),
  },
  input: {
    height: hp('6.5%'),
    borderWidth: 1,
    borderColor: theme.lightGray,
    borderRadius: wp('3%'),
    paddingHorizontal: wp('4%'),
    fontSize: wp('4%'),
    color: theme.dark,
    backgroundColor: theme.white,
    marginBottom: hp('2%'),
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    marginBottom: hp('2%'),
  },
  passwordInput: {
    flex: 1,
    paddingRight: wp('12%'),
    marginBottom: 0,
  },
  eyeIcon: {
    position: 'absolute',
    right: wp('4%'),
    padding: wp('2%'),
  },
  forgotPasswordButton: {
    alignSelf: 'flex-end',
    paddingVertical: hp('1%'),
  },
  forgotText: {
    color: theme.primary,
    fontSize: wp('3.5%'),
    fontWeight: '500',
  },
  signUpButton: {
    height: hp('6.5%'),
    backgroundColor: theme.primary,
    borderRadius: wp('3%'),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp('3%'),
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  disabledButton: {
    opacity: 0.7,
  },
  buttonText: {
    color: theme.white,
    fontSize: wp('4.5%'),
    fontWeight: '600',
  },
  orText: {
    textAlign: 'center',
    color: theme.gray,
    fontSize: wp('3.5%'),
    marginBottom: hp('2%'),
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: wp('4%'),
    marginBottom: hp('3%'),
  },
  socialButton: {
    width: wp('12%'),
    height: wp('12%'),
    borderRadius: wp('6%'),
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  loginPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  promptText: {
    color: theme.gray,
    fontSize: wp('3.5%'),
  },
  linkText: {
    color: theme.primary,
    fontSize: wp('3.5%'),
    fontWeight: '600',
  },

  // Navigation Styles  
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: hp('2%'),
    gap: wp('2%'),
  },
  navDot: {
    width: wp('2%'),
    height: wp('2%'),
    borderRadius: wp('1%'),
    backgroundColor: theme.lightGray,
  },
  activeDot: {
    backgroundColor: theme.primary,
  },
});

export default styles;
