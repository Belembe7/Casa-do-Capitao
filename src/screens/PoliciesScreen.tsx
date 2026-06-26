import React from 'react';

import { View, Text, StyleSheet, ScrollView } from 'react-native';

import { useTranslation } from 'react-i18next';

import { useNavigation } from '@react-navigation/native';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { Ionicons } from '@expo/vector-icons';

import { Header, SectionTitle, ContentContainer } from '../components';

import { colors, spacing, borderRadius, typography } from '../theme';

import { RootStackParamList } from '../navigation/types';



type Nav = NativeStackNavigationProp<RootStackParamList>;



const policyKeys = [

  { key: 'checkin', icon: 'time' as const },

  { key: 'cancellation', icon: 'close-circle' as const },

  { key: 'children', icon: 'happy' as const },

  { key: 'pets', icon: 'paw' as const },

  { key: 'payment', icon: 'card' as const },

  { key: 'privacy', icon: 'shield-checkmark' as const },

];



export const PoliciesScreen: React.FC = () => {

  const { t } = useTranslation();

  const navigation = useNavigation<Nav>();



  return (

    <View style={styles.container}>

      <Header

        showBack

        onBack={() => navigation.goBack()}

        title={t('policies.title')}

        subtitle={t('policies.subtitle')}

      />

      <ScrollView

        contentContainerStyle={styles.scroll}

        showsVerticalScrollIndicator={false}

      >

        <ContentContainer>

          <SectionTitle

            title={t('policies.sectionTitle')}

            subtitle={t('policies.sectionSubtitle')}

          />

          {policyKeys.map((policy) => (

            <View key={policy.key} style={styles.policyCard}>

              <View style={styles.policyHeader}>

                <Ionicons name={policy.icon} size={22} color={colors.primary} />

                <Text style={styles.policyTitle}>

                  {t(`policies.items.${policy.key}.title`)}

                </Text>

              </View>

              <Text style={styles.policyContent}>

                {t(`policies.items.${policy.key}.content`)}

              </Text>

            </View>

          ))}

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

  policyCard: {

    backgroundColor: colors.white,

    borderRadius: borderRadius.lg,

    padding: spacing.md,

    marginBottom: spacing.sm,

  },

  policyHeader: {

    flexDirection: 'row',

    alignItems: 'center',

    gap: spacing.sm,

    marginBottom: spacing.sm,

  },

  policyTitle: {

    ...typography.h3,

    fontSize: 16,

  },

  policyContent: {

    ...typography.bodySmall,

    lineHeight: 22,

    color: colors.textLight,

  },

});

