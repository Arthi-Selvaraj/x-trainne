import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  useColorScheme,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import OTPInputView from '@twotalltotems/react-native-otp-input';
import Button from '@/components/Button';

export default function OtpVerification() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const [otp, setOtp] = useState('');

  const backgroundImage =
    colorScheme === 'dark'
      ? require('@/assets/images/otp-bg-dark.jpg')
      : require('@/assets/images/otp-bg-light.jpg');

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <View style={styles.container}>
        <Text style={styles.title}>OTP Verification</Text>
        <Text style={styles.subtitle}>
          We have sent an OTP to{' '}
          <Text style={styles.highlight}>(+1 310-555-7788)</Text>
        </Text>

       <OTPInputView
  style={{ width: '100%', height: 80 }}
  pinCount={6}
  autoFocusOnLoad
  codeInputFieldStyle={{
    width: 40,
    height: 45,
    borderBottomWidth: 2,
    borderColor: '#00AFFF',
    fontSize: 20,
    color: '#000',
  }}
  onCodeChanged={(code) => setOtp(code)}
  onCodeFilled={(code) => console.log(`Code is ${code}`)}
/>
        <Button title="Verify" onPress={() => console.log('OTP submitted:', otp)} />

        <Text style={styles.resendText}>
          Didn’t receive OTP?{' '}
          <Text style={styles.resendLink} onPress={() => console.log('Resend')}>
            Resend
          </Text>
        </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 24,
    fontFamily: 'OpenSansBold',
    textAlign: 'center',
    color: '#000',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'OpenSans',
    textAlign: 'center',
    color: '#000',
    marginBottom: 30,
  },
  highlight: {
    color: '#00AFFF',
    fontFamily: 'OpenSansSemiBold',
  },
  otpContainer: {
    width: '100%',
    height: 80,
    marginBottom: 24,
  },
  underlineStyleBase: {
    width: 40,
    height: 45,
    borderBottomWidth: 2,
    borderColor: '#00AFFF',
    color: '#000',
    fontSize: 20,
    fontFamily: 'OpenSansBold',
  },
  underlineStyleHighlight: {
    borderColor: '#00AFFF',
  },
  resendText: {
    marginTop: 20,
    textAlign: 'center',
    color: '#000',
    fontFamily: 'OpenSans',
  },
  resendLink: {
    color: '#00AFFF',
    fontFamily: 'OpenSansSemiBold',
  },
});
