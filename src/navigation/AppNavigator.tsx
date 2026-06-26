import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors } from '../theme';
import { RootStackParamList } from './types';
import { TabNavigator } from './TabNavigator';
import { RoomDetailScreen } from '../screens/RoomDetailScreen';
import { AboutScreen } from '../screens/AboutScreen';
import { RestaurantScreen } from '../screens/RestaurantScreen';
import { LocationScreen } from '../screens/LocationScreen';
import { FacilitiesScreen } from '../screens/FacilitiesScreen';
import { PoliciesScreen } from '../screens/PoliciesScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => (
  <NavigationContainer>
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.grayLight },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="MainTabs" component={TabNavigator} />
      <Stack.Screen name="RoomDetail" component={RoomDetailScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="Restaurant" component={RestaurantScreen} />
      <Stack.Screen name="Location" component={LocationScreen} />
      <Stack.Screen name="Facilities" component={FacilitiesScreen} />
      <Stack.Screen name="Policies" component={PoliciesScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);
