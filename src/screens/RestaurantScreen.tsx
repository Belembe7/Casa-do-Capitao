import React from 'react';

import { View, Text, StyleSheet, ScrollView } from 'react-native';

import { Image } from 'expo-image';

import { useTranslation } from 'react-i18next';

import { useNavigation } from '@react-navigation/native';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { Ionicons } from '@expo/vector-icons';

import { Header, SectionTitle, AppButton, ContentContainer } from '../components';

import { colors, spacing, borderRadius, typography } from '../theme';

import { RootStackParamList } from '../navigation/types';



type Nav = NativeStackNavigationProp<RootStackParamList>;



const RESTAURANT_IMAGE =

  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80';



export const RestaurantScreen: React.FC = () => {

  const { t } = useTranslation();

  const navigation = useNavigation<Nav>();

  const menuHighlights = t('restaurant.menu', { returnObjects: true }) as string[];



  return (

    <View style={styles.container}>

      <Header

        showBack

        onBack={() => navigation.goBack()}

        title={t('restaurant.title')}

        subtitle={t('restaurant.subtitle')}

      />

      <ScrollView

        contentContainerStyle={styles.scroll}

        showsVerticalScrollIndicator={false}

      >

        <Image source={{ uri: RESTAURANT_IMAGE }} style={styles.hero} contentFit="cover" />

        <ContentContainer style={styles.content}>

          <SectionTitle

            title={t('restaurant.sectionTitle')}

            subtitle={t('restaurant.sectionSubtitle')}

          />



          <Text style={styles.paragraph}>{t('restaurant.p1')}</Text>

          <Text style={styles.paragraph}>{t('restaurant.p2')}</Text>



          <SectionTitle title={t('restaurant.menuTitle')} />

          <View style={styles.menuList}>

            {menuHighlights.map((item) => (

              <View key={item} style={styles.menuItem}>

                <Ionicons name="restaurant" size={18} color={colors.primary} />

                <Text style={styles.menuText}>{item}</Text>

              </View>

            ))}

          </View>



          <View style={styles.infoBox}>

            <Ionicons name="time-outline" size={20} color={colors.primary} />

            <Text style={styles.infoText}>{t('restaurant.hours')}</Text>

          </View>



          <AppButton

            title={t('common.bookTable')}

            onPress={() =>

              navigation.navigate('MainTabs', { screen: 'Contact' })

            }

            variant="terracotta"

            fullWidth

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

    height: 260,

  },

  content: {

    padding: spacing.lg,

  },

  paragraph: {

    ...typography.body,

    marginBottom: spacing.md,

    lineHeight: 26,

    color: colors.textLight,

  },

  menuList: {

    marginBottom: spacing.lg,

    gap: spacing.sm,

  },

  menuItem: {

    flexDirection: 'row',

    alignItems: 'center',

    gap: spacing.sm,

    backgroundColor: colors.white,

    padding: spacing.md,

    borderRadius: borderRadius.md,

  },

  menuText: {

    ...typography.body,

    flex: 1,

  },

  infoBox: {

    flexDirection: 'row',

    gap: spacing.md,

    backgroundColor: colors.grayLight,

    padding: spacing.md,

    borderRadius: borderRadius.md,

    marginBottom: spacing.lg,

    borderLeftWidth: 4,

    borderLeftColor: colors.primary,

  },

  infoText: {

    ...typography.bodySmall,

    lineHeight: 22,

    flex: 1,

  },

});

