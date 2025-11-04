import React from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';

export default function OnboardingScreen1({ navigation }) {
  return (
    <ImageBackground 
             source={require('../../assets/images/Onboarding1.png')}
             style={styles.container}
             resizeMode="cover"
           >
      <View style={styles.overlay}>
        <Text style={styles.title}>Luxury and Classy Hotels</Text>
        <Text style={styles.description}>
          The Best quality hotels and staycation with international standards are curated
        </Text>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.navigate('Onboarding2')}
        >
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
        <Text style={styles.skip} onPress={() => navigation.navigate('SignIn')}>
          Skip
        </Text>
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