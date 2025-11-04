import AsyncStorage from '@react-native-async-storage/async-storage';

export const clearOnboardingState = async () => {
  try {

    const keys = await AsyncStorage.getAllKeys();
    
    
    const onboardingKeys = keys.filter(key => 
      key.includes('hasSeenOnboarding_') || key.includes('isNewUser_')
    );
    
    
    await AsyncStorage.multiRemove(onboardingKeys);
    
    console.log('Onboarding state cleared!');
  } catch (error) {
    console.error('Error clearing onboarding state:', error);
  }
};

export const clearOldOnboardingKey = async () => {
  try {
    await AsyncStorage.removeItem('hasSeenOnboarding');
    console.log('Old onboarding key cleared!');
  } catch (error) {
    console.error('Error clearing old onboarding key:', error);
  }
};