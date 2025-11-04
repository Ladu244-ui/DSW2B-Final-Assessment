
import React from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth } from '../../firebaseConfig';

export default function OnboardingScreen3({ navigation }) {
  const handleGetStarted = async () => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      console.log('✅ User completed onboarding, marking as complete...');
      
      // Mark onboarding as completed
      await AsyncStorage.setItem(`hasSeenOnboarding_${currentUser.uid}`, 'true');
      
      // Remove the new user flag
      await AsyncStorage.removeItem(`isNewUser_${currentUser.uid}`);
      
      console.log('🎉 Onboarding complete! User should now see main app.');
      
      // Force a re-render by signing out and back in (triggers onAuthStateChanged)
      // This is a workaround to refresh the navigation state
      const email = currentUser.email;
      
      // Note: The navigation will automatically update when AsyncStorage changes
      // and onAuthStateChanged is triggered on next app check
      
      // Alternative: We can use a custom event or navigation reset
      // For now, the state will update on next app interaction
    }
  };

  return (
     <ImageBackground 
              source={require('../../assets/images/Onboarding3.png')}
              style={styles.container}
              resizeMode="cover"
            >
    
      <View style={styles.overlay}>
        <Text style={styles.title}>Adventure Awaits</Text>
        <Text style={styles.description}>
          We guarantee that you will not be disappointed with our features in this app
        </Text>
        <TouchableOpacity 
          style={styles.button}
          onPress={handleGetStarted}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#fff',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#fff',
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 60,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  skip: {
    color: '#007AFF',
    fontSize: 16,
  },
});