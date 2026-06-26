import React from 'react';

import {

  View,

  Text,

  StyleSheet,

  ScrollView,

  useWindowDimensions,

} from 'react-native';

import { Image } from 'expo-image';

import { useTranslation } from 'react-i18next';

import { useNavigation } from '@react-navigation/native';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';

import { CompositeNavigationProp } from '@react-navigation/native';

import {

  AppButton,

  FeatureCard,

  SectionTitle,

  ContentContainer,

  LanguageSelector,
  WebMotion,

} from '../components';

import { useTranslatedHighlights } from '../hooks/useTranslatedData';

import { colors, spacing, typography, borderRadius } from '../theme';

import { RootStackParamList, MainTabParamList } from '../navigation/types';



type HomeNav = CompositeNavigationProp<

  BottomTabNavigationProp<MainTabParamList, 'Home'>,

  NativeStackNavigationProp<RootStackParamList>

>;



const BANNER_IMAGE =

  'https://images.unsplash.com/photo-1520250497591-112f2fc40a24?w=1200&q=80';



export const HomeScreen: React.FC = () => {

  const { t } = useTranslation();

  const navigation = useNavigation<HomeNav>();

  const { width } = useWindowDimensions();

  const homeHighlights = useTranslatedHighlights();

  const isWide = width >= 768;

  const highlightWidth = isWide ? (width - spacing.lg * 2 - spacing.md) / 4 : (width - spacing.lg * 2 - spacing.sm) / 2;



  const exploreItems = [

    { title: t('home.exploreAbout'), screen: 'About' as const },

    { title: t('home.exploreRestaurant'), screen: 'Restaurant' as const },

    { title: t('home.exploreFacilities'), screen: 'Facilities' as const },

    { title: t('home.exploreLocation'), screen: 'Location' as const },

    { title: t('home.explorePolicies'), screen: 'Policies' as const },

  ];



  const handleHighlightPress = (id: string) => {

    switch (id) {

      case 'quartos':

        navigation.navigate('Rooms');

        break;

      case 'restaurante':

        navigation.navigate('Restaurant');

        break;

      case 'piscina':

      case 'baia':

        navigation.navigate('Gallery');

        break;

      default:

        break;

    }

  };



  return (

    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      <View style={styles.bannerContainer}>

        <Image source={{ uri: BANNER_IMAGE }} style={styles.banner} contentFit="cover" />

        <View style={styles.bannerOverlay} />

        <View style={styles.langBar}>

          <LanguageSelector />

        </View>

        <WebMotion style={styles.bannerContent}>

          <View style={styles.starBadge}>

            <Text style={styles.starText}>{t('home.starBadge')}</Text>

          </View>

          <Text style={styles.hotelName}>{t('common.hotelName')}</Text>

          <Text style={styles.tagline}>{t('home.tagline')}</Text>

          <AppButton

            title={t('common.bookNow')}

            onPress={() => navigation.navigate('Booking', undefined)}

            variant="terracotta"

            style={styles.ctaButton}

          />

        </WebMotion>

      </View>



      <ContentContainer style={styles.content}>

        <SectionTitle

          title={t('home.highlightsTitle')}

          subtitle={t('home.highlightsSubtitle')}

        />

        <View style={[styles.highlightsGrid, isWide && styles.highlightsGridWide]}>

          {homeHighlights.map((item) => (

            <View key={item.id} style={{ width: highlightWidth }}>

              <FeatureCard

                feature={item}

                compact

                onPress={() => handleHighlightPress(item.id)}

              />

            </View>

          ))}

        </View>



        <View style={styles.historySection}>

          <SectionTitle

            title={t('home.historyTitle')}

            subtitle={t('home.historySubtitle')}

            light

          />

          <Text style={styles.historyText}>{t('home.historyText')}</Text>

        </View>



        <SectionTitle

          title={t('home.exploreTitle')}

          subtitle={t('home.exploreSubtitle')}

        />

        <View style={styles.exploreGrid}>

          {exploreItems.map((item) => (

            <AppButton

              key={item.screen}

              title={item.title}

              onPress={() => navigation.navigate(item.screen)}

              variant="outline"

              style={styles.exploreButton}

            />

          ))}

        </View>

      </ContentContainer>

    </ScrollView>

  );

};



const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: colors.grayLight,

  },

  bannerContainer: {

    height: 420,

    position: 'relative',

  },

  banner: {

    width: '100%',

    height: '100%',

  },

  bannerOverlay: {

    ...StyleSheet.absoluteFillObject,

    backgroundColor: colors.overlay,

  },

  langBar: {

    position: 'absolute',

    top: spacing.lg,

    right: spacing.lg,

    zIndex: 10,

  },

  bannerContent: {

    ...StyleSheet.absoluteFillObject,

    justifyContent: 'flex-end',

    padding: spacing.lg,

    paddingBottom: spacing.xl,

  },

  starBadge: {

    alignSelf: 'flex-start',

    backgroundColor: colors.primary,

    paddingHorizontal: spacing.md,

    paddingVertical: spacing.xs,

    borderRadius: borderRadius.full,

    marginBottom: spacing.sm,

  },

  starText: {

    ...typography.caption,

    color: colors.white,

    fontWeight: '600',

  },

  hotelName: {

    ...typography.hero,

    marginBottom: spacing.xs,

  },

  tagline: {

    ...typography.body,

    color: 'rgba(255,255,255,0.9)',

    marginBottom: spacing.lg,

  },

  ctaButton: {

    alignSelf: 'flex-start',

    paddingHorizontal: spacing.xl,

  },

  content: {

    padding: spacing.lg,

  },

  highlightsGrid: {

    flexDirection: 'row',

    flexWrap: 'wrap',

    gap: spacing.sm,

    marginBottom: spacing.xl,

  },

  highlightsGridWide: {

    gap: spacing.md,

  },

  historySection: {

    backgroundColor: colors.primary,

    borderRadius: borderRadius.lg,

    padding: spacing.lg,

    marginBottom: spacing.xl,

  },

  historyText: {

    ...typography.body,

    color: 'rgba(255,255,255,0.9)',

    lineHeight: 26,

  },

  exploreGrid: {

    flexDirection: 'row',

    flexWrap: 'wrap',

    gap: spacing.sm,

    marginBottom: spacing.xl,

  },

  exploreButton: {

    flexGrow: 1,

    minWidth: '45%',

  },

});

