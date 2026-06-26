import React from 'react';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { useTranslation } from 'react-i18next';

import { Ionicons } from '@expo/vector-icons';

import { colors } from '../theme';

import { MainTabParamList } from './types';

import { HomeScreen } from '../screens/HomeScreen';

import { RoomsScreen } from '../screens/RoomsScreen';

import { BookingScreen } from '../screens/BookingScreen';

import { GalleryScreen } from '../screens/GalleryScreen';

import { ContactScreen } from '../screens/ContactScreen';



const Tab = createBottomTabNavigator<MainTabParamList>();



const tabIcons: Record<

  keyof MainTabParamList,

  { active: keyof typeof Ionicons.glyphMap; inactive: keyof typeof Ionicons.glyphMap }

> = {

  Home: { active: 'home', inactive: 'home-outline' },

  Rooms: { active: 'bed', inactive: 'bed-outline' },

  Booking: { active: 'calendar', inactive: 'calendar-outline' },

  Gallery: { active: 'images', inactive: 'images-outline' },

  Contact: { active: 'call', inactive: 'call-outline' },

};



export const TabNavigator: React.FC = () => {

  const { t } = useTranslation();



  const tabLabels: Record<keyof MainTabParamList, string> = {

    Home: t('tabs.home'),

    Rooms: t('tabs.rooms'),

    Booking: t('tabs.booking'),

    Gallery: t('tabs.gallery'),

    Contact: t('tabs.contact'),

  };



  return (

    <Tab.Navigator

      screenOptions={({ route }) => ({

        headerShown: false,

        tabBarActiveTintColor: colors.primary,

        tabBarInactiveTintColor: colors.textMuted,

        tabBarStyle: {

          backgroundColor: colors.white,

          borderTopColor: colors.border,

          paddingBottom: 4,

          height: 60,

        },

        tabBarLabelStyle: {

          fontSize: 11,

          fontWeight: '500',

        },

        tabBarIcon: ({ focused, color, size }) => {

          const icons = tabIcons[route.name];

          const iconName = focused ? icons.active : icons.inactive;

          return <Ionicons name={iconName} size={size} color={color} />;

        },

      })}

    >

      <Tab.Screen

        name="Home"

        component={HomeScreen}

        options={{ tabBarLabel: tabLabels.Home }}

      />

      <Tab.Screen

        name="Rooms"

        component={RoomsScreen}

        options={{ tabBarLabel: tabLabels.Rooms }}

      />

      <Tab.Screen

        name="Booking"

        component={BookingScreen}

        options={{ tabBarLabel: tabLabels.Booking }}

      />

      <Tab.Screen

        name="Gallery"

        component={GalleryScreen}

        options={{ tabBarLabel: tabLabels.Gallery }}

      />

      <Tab.Screen

        name="Contact"

        component={ContactScreen}

        options={{ tabBarLabel: tabLabels.Contact }}

      />

    </Tab.Navigator>

  );

};

