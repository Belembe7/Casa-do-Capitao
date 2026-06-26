import React from 'react';

import { View, Text, StyleSheet, ScrollView, useWindowDimensions } from 'react-native';

import { useTranslation } from 'react-i18next';

import { useNavigation } from '@react-navigation/native';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { Header, FeatureCard, SectionTitle, ContentContainer } from '../components';

import { useTranslatedFacilities } from '../hooks/useTranslatedData';

import { colors, spacing, typography } from '../theme';

import { RootStackParamList } from '../navigation/types';



type Nav = NativeStackNavigationProp<RootStackParamList>;



export const FacilitiesScreen: React.FC = () => {

  const { t } = useTranslation();

  const navigation = useNavigation<Nav>();

  const facilities = useTranslatedFacilities();

  const { width } = useWindowDimensions();

  const isWide = width >= 768;

  const cardWidth = isWide ? (Math.min(width, 960) - spacing.lg * 2 - spacing.md * 2) / 3 : (width - spacing.lg * 2 - spacing.sm) / 2;



  return (

    <View style={styles.container}>

      <Header

        showBack

        onBack={() => navigation.goBack()}

        title={t('facilities.title')}

        subtitle={t('facilities.subtitle')}

      />

      <ScrollView

        contentContainerStyle={styles.scroll}

        showsVerticalScrollIndicator={false}

      >

        <ContentContainer>

          <SectionTitle

            title={t('facilities.sectionTitle')}

            subtitle={t('facilities.sectionSubtitle')}

          />

          <Text style={styles.intro}>{t('facilities.intro')}</Text>

          <View style={styles.grid}>

            {facilities.map((feature) => (

              <View key={feature.id} style={{ width: cardWidth }}>

                <FeatureCard feature={feature} />

              </View>

            ))}

          </View>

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

    padding: spacing.lg,

    paddingBottom: spacing.xxl,

  },

  intro: {

    ...typography.body,

    color: colors.textLight,

    marginBottom: spacing.lg,

    lineHeight: 26,

  },

  grid: {

    flexDirection: 'row',

    flexWrap: 'wrap',

    gap: spacing.md,

  },

});

