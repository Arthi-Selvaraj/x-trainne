import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  ImageBackground,
  useColorScheme,
} from 'react-native';
import { router } from 'expo-router';
import Button from '../../components/Button';
import Colors from '../../constants/Colors';

export default function NumberVerification() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const [phone, setPhone] = useState('');

 const handleSendCode = () => {
  // TODO: Add validation
  router.push('/(auth)/otp-verification');
};


  return (
    <ImageBackground
      source={theme.background}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.text }]}>OTP Verification</Text>
        <Text style={[styles.subtitle, { color: theme.text }]}>
          Please enter your mobile number to verify your account
        </Text>

        <View style={[styles.inputContainer, { borderColor: theme.inputBorder }]}>
          <Image
            source={require('../../assets/images/flag-us.png')}
            style={styles.flag}
            resizeMode="contain"
          />
          <Text style={[styles.code, { color: theme.text }]}>+1</Text>
          <TextInput
            style={[styles.input, { color: theme.text }]}
            placeholder="310-555-7788"
            placeholderTextColor="#888"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        <Button
          title="Send Code"
          onPress={handleSendCode}
          backgroundColor={theme.button}
          textColor={theme.buttonText}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 24,
  },
  content: {
    marginBottom: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.2,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  flag: {
    width: 24,
    height: 16,
    marginRight: 10,
  },
  code: {
    fontSize: 16,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
});
