import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialIcons';
import OnboardingScreen1 from '../screens/onboarding/OnboardingScreen1';
import OnboardingScreen2 from '../screens/onboarding/OnboardingScreen2';
import OnboardingScreen3 from '../screens/onboarding/OnboardingScreen3';
import SignInScreen from '../screens/auth/SignInScreen';
import SignUpScreen from '../screens/auth/SignUpScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';
import ExploreScreen from '../screens/main/ExploreScreen';
import HotelDetailsScreen from '../screens/main/HotelDetailsScreen';
import BookingScreen from '../screens/main/BookingScreen';
import BookingConfirmationScreen from '../screens/main/BookingConfirmationScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import DealsScreen from '../screens/main/DealsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function ExploreStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="ExploreList" 
        component={ExploreScreen}
        options={{ title: 'Explore Hotels' }}
      />
      <Stack.Screen 
        name="HotelDetails" 
        component={HotelDetailsScreen}
        options={{ title: 'Hotel Details' }}
      />
      <Stack.Screen 
        name="Booking" 
        component={BookingScreen}
        options={{ title: 'Complete Booking' }}
      />
      <Stack.Screen 
        name="BookingConfirmation" 
        component={BookingConfirmationScreen}
        options={{ 
          title: 'Booking Confirmed',
          headerLeft: null,
          gestureEnabled: false,
        }}
      />
    </Stack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Explore') iconName = 'search';
          else if (route.name === 'Deals') iconName = 'local-offer';
          else if (route.name === 'Profile') iconName = 'person';
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen 
        name="Explore" 
        component={ExploreStack}
        options={{ headerShown: false }}
      />
      <Tab.Screen 
        name="Deals" 
        component={DealsScreen}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}

function AuthStack() {
  return (
    <Stack.Navigator 
      screenOptions={{ headerShown: false }}
      initialRouteName="SignIn"
    >
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [isNewUser, setIsNewUser] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const checkOnboardingStatus = async (currentUser) => {
    if (!currentUser) return false;
    
    try {
      const hasSeenOnboarding = await AsyncStorage.getItem(`hasSeenOnboarding_${currentUser.uid}`);
      const isNewUserFlag = await AsyncStorage.getItem(`isNewUser_${currentUser.uid}`);
      
      console.log('🔍 Checking onboarding status:', {
        hasSeenOnboarding,
        isNewUserFlag,
        shouldShow: !hasSeenOnboarding && isNewUserFlag === 'true'
      });
      
      if (!hasSeenOnboarding && isNewUserFlag === 'true') {
        setShowOnboarding(true);
        setIsNewUser(true);
        return true;
      } else {
        setShowOnboarding(false);
        setIsNewUser(false);
        return false;
      }
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      setShowOnboarding(false);
      setIsNewUser(false);
      return false;
    }
  };

  useEffect(() => {
    const cleanupOldKeys = async () => {
      try {
        await AsyncStorage.removeItem('hasSeenOnboarding');
      } catch (error) {
        console.error('Error cleaning old keys:', error);
      }
    };

    cleanupOldKeys();

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      console.log('🔐 Auth state changed:', currentUser?.uid);
      setUser(currentUser);
      
      if (currentUser) {
        await checkOnboardingStatus(currentUser);
      } else {
        setShowOnboarding(false);
        setIsNewUser(false);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, [refreshKey]); // Re-run when refreshKey changes

  // Add interval to check onboarding status periodically when user is logged in
  useEffect(() => {
    if (!user || !showOnboarding) return;

    const interval = setInterval(async () => {
      const hasSeenOnboarding = await AsyncStorage.getItem(`hasSeenOnboarding_${user.uid}`);
      if (hasSeenOnboarding === 'true') {
        console.log('✅ Onboarding completed detected, refreshing navigation...');
        setShowOnboarding(false);
        setIsNewUser(false);
      }
    }, 1000); // Check every second

    return () => clearInterval(interval);
  }, [user, showOnboarding]);

  if (loading) {
    return null;
  }

  console.log('📱 Navigation state:', { 
    user: user?.uid, 
    showOnboarding, 
    destination: user ? (showOnboarding ? 'Onboarding' : 'MainApp') : 'Auth' 
  });

  return (
    <NavigationContainer>
      {user ? (
        showOnboarding ? (
          <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Onboarding1">
            <Stack.Screen name="Onboarding1" component={OnboardingScreen1} />
            <Stack.Screen name="Onboarding2" component={OnboardingScreen2} />
            <Stack.Screen name="Onboarding3" component={OnboardingScreen3} />
          </Stack.Navigator>
        ) : (
          <MainTabs />
        )
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
}
