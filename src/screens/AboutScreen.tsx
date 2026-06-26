import React from 'react';

import { View, Text, StyleSheet, ScrollView } from 'react-native';

import { Image } from 'expo-image';

import { useTranslation } from 'react-i18next';

import { useNavigation } from '@react-navigation/native';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { Header, SectionTitle, AppButton, ContentContainer } from '../components';

import { colors, spacing, borderRadius, typography } from '../theme';

import { RootStackParamList } from '../navigation/types';



type Nav = NativeStackNavigationProp<RootStackParamList>;



const ABOUT_IMAGE =

  'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80';



export const AboutScreen: React.FC = () => {

  const { t } = useTranslation();

  const navigation = useNavigation<Nav>();



  return (

    <View style={styles.container}>

      <Header

        showBack

        onBack={() => navigation.goBack()}

        title={t('about.title')}

      />

      <ScrollView

        contentContainerStyle={styles.scroll}

        showsVerticalScrollIndicator={false}

      >

        <Image source={{ uri: ABOUT_IMAGE }} style={styles.hero} contentFit="cover" />

        <ContentContainer style={styles.content}>

          <SectionTitle

            title={t('about.sectionTitle')}

            subtitle={t('about.sectionSubtitle')}

          />



          <Text style={styles.paragraph}>{t('about.p1')}</Text>

          <Text style={styles.paragraph}>{t('about.p2')}</Text>



          <View style={styles.highlightBox}>

            <Text style={styles.highlightTitle}>{t('about.highlightTitle')}</Text>

            <Text style={styles.highlightText}>{t('about.highlightText')}</Text>

          </View>



          <Text style={styles.paragraph}>{t('about.p3')}</Text>



          <AppButton

            title={t('common.viewRooms')}

            onPress={() =>

              navigation.navigate('MainTabs', { screen: 'Rooms' })

            }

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

    height: 240,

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

  highlightBox: {

    backgroundColor: colors.primary,

    borderRadius: borderRadius.lg,

    padding: spacing.lg,

    marginVertical: spacing.md,

  },

  highlightTitle: {

    ...typography.h3,

    color: colors.white,

    marginBottom: spacing.sm,

  },

  highlightText: {

    ...typography.body,

    color: 'rgba(255,255,255,0.9)',

    lineHeight: 24,

  },

  button: {

    marginTop: spacing.lg,

  },

});

