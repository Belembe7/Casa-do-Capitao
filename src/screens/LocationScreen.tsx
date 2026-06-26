import React from 'react';

import { View, Text, StyleSheet, ScrollView } from 'react-native';

import { Image } from 'expo-image';

import { useTranslation } from 'react-i18next';

import { useNavigation } from '@react-navigation/native';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { Ionicons } from '@expo/vector-icons';

import { Header, SectionTitle, AppButton, ContentContainer } from '../components';

import { hotelInfo } from '../data/features';

import { openGoogleMaps } from '../utils/links';

import { colors, spacing, borderRadius, typography } from '../theme';

import { RootStackParamList } from '../navigation/types';



type Nav = NativeStackNavigationProp<RootStackParamList>;



const MAP_IMAGE =

  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80';



const placeKeys = ['market', 'cathedral', 'museum', 'mosque', 'airport', 'beach'] as const;



export const LocationScreen: React.FC = () => {

  const { t } = useTranslation();

  const navigation = useNavigation<Nav>();



  return (

    <View style={styles.container}>

      <Header

        showBack

        onBack={() => navigation.goBack()}

        title={t('location.title')}

      />

      <ScrollView

        contentContainerStyle={styles.scroll}

        showsVerticalScrollIndicator={false}

      >

        <Image source={{ uri: MAP_IMAGE }} style={styles.hero} contentFit="cover" />

        <ContentContainer style={styles.content}>

          <SectionTitle

            title={t('location.sectionTitle')}

            subtitle={t('location.sectionSubtitle')}

          />



          <View style={styles.addressCard}>

            <Ionicons name="location" size={24} color={colors.primary} />

            <Text style={styles.address}>{hotelInfo.address}</Text>

          </View>



          <Text style={styles.paragraph}>{t('location.p1')}</Text>

          <Text style={styles.paragraph}>{t('location.p2')}</Text>



          <SectionTitle title={t('location.nearbyTitle')} />

          <View style={styles.placesList}>

            {placeKeys.map((key) => (

              <View key={key} style={styles.placeItem}>

                <Ionicons name="navigate-circle" size={20} color={colors.primaryLight} />

                <View style={styles.placeInfo}>

                  <Text style={styles.placeName}>

                    {t(`location.places.${key}.name`)}

                  </Text>

                  <Text style={styles.placeDistance}>

                    {t(`location.places.${key}.distance`)}

                  </Text>

                </View>

              </View>

            ))}

          </View>



          <AppButton

            title={t('common.openGoogleMaps')}

            onPress={openGoogleMaps}

            variant="terracotta"

            fullWidth

            style={styles.button}

          />

        </ContentContainer>

      </ScrollView>

    </View>

  );

};



const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: colors.grayLight,

  },

  scroll: {

    paddingBottom: spacing.xxl,

  },

  hero: {

    width: '100%',

    height: 220,

  },

  content: {

    padding: spacing.lg,

  },

  addressCard: {

    flexDirection: 'row',

    alignItems: 'center',

    gap: spacing.md,

    backgroundColor: colors.white,

    padding: spacing.md,

    borderRadius: borderRadius.lg,

    marginBottom: spacing.lg,

  },

  address: {

    ...typography.body,

    flex: 1,

    fontWeight: '500',

  },

  paragraph: {

    ...typography.body,

    marginBottom: spacing.md,

    lineHeight: 26,

    color: colors.textLight,

  },

  placesList: {

    marginBottom: spacing.lg,

    gap: spacing.sm,

  },

  placeItem: {

    flexDirection: 'row',

    alignItems: 'center',

    gap: spacing.sm,

    backgroundColor: colors.white,

    padding: spacing.md,

    borderRadius: borderRadius.md,

  },

  placeInfo: {

    flex: 1,

  },

  placeName: {

    ...typography.body,

    fontWeight: '500',

  },

  placeDistance: {

    ...typography.caption,

    color: colors.textMuted,

  },

  button: {

    marginTop: spacing.md,

  },

});

