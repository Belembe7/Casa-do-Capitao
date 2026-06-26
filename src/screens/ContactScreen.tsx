import React, { useState } from 'react';

import {

  View,

  Text,

  StyleSheet,

  ScrollView,

  TouchableOpacity,

} from 'react-native';

import { useTranslation } from 'react-i18next';

import { Ionicons } from '@expo/vector-icons';

import {

  Header,

  SectionTitle,

  AppButton,

  TextInputField,

  ContentContainer,

} from '../components';

import { hotelInfo } from '../data/features';

import { submitContact } from '../services/contactService';
import { useToast } from '../feedback/ToastContext';

import { openGoogleMaps, openWhatsApp, openPhone, openEmail } from '../utils/links';

import { colors, spacing, borderRadius, typography, shadows } from '../theme';



export const ContactScreen: React.FC = () => {

  const { t } = useTranslation();
  const { showToast } = useToast();

  const [name, setName] = useState('');

  const [email, setEmail] = useState('');

  const [subject, setSubject] = useState('');

  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);



  const handleContactSubmit = async () => {
    if (loading) return;

    setLoading(true);

    try {

      const result = await submitContact({ name, email, subject, message }, t);

      if (result.success) {

        showToast('success', result.message);

        setName('');

        setEmail('');

        setSubject('');

        setMessage('');

      } else {

        showToast('warning', result.message || t('feedback.requiredFields'));

      }

    } catch {

      showToast('error', t('feedback.operationFailed'));

    } finally {

      setLoading(false);

    }

  };



  const contactItems = [

    {

      icon: 'call' as const,

      label: t('contact.phone'),

      value: hotelInfo.phone,

      onPress: openPhone,

    },

    {

      icon: 'mail' as const,

      label: t('contact.email'),

      value: hotelInfo.email,

      onPress: () => openEmail(),

    },

    {

      icon: 'logo-whatsapp' as const,

      label: t('contact.whatsapp'),

      value: hotelInfo.whatsapp,

      onPress: () => openWhatsApp(t('contact.whatsappMessage')),

    },

    {

      icon: 'location' as const,

      label: t('contact.location'),

      value: hotelInfo.address,

      onPress: openGoogleMaps,

    },

  ];



  return (

    <View style={styles.container}>

      <Header title={t('contact.title')} subtitle={t('contact.subtitle')} />

      <ScrollView

        contentContainerStyle={styles.scroll}

        keyboardShouldPersistTaps="handled"

        showsVerticalScrollIndicator={false}

      >

        <ContentContainer>

          <SectionTitle

            title={t('contact.sectionTitle')}

            subtitle={t('contact.sectionSubtitle')}

          />



          {contactItems.map((item) => (

            <TouchableOpacity

              key={item.label}

              style={styles.contactCard}

              onPress={item.onPress}

              activeOpacity={0.7}

            >

              <View style={styles.contactIcon}>

                <Ionicons name={item.icon} size={22} color={colors.primary} />

              </View>

              <View style={styles.contactInfo}>

                <Text style={styles.contactLabel}>{item.label}</Text>

                <Text style={styles.contactValue}>{item.value}</Text>

              </View>

              <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />

            </TouchableOpacity>

          ))}



          <AppButton

            title={t('common.openGoogleMaps')}

            onPress={openGoogleMaps}

            variant="outline"

            fullWidth

            style={styles.mapsButton}

          />



          <SectionTitle

            title={t('contact.formTitle')}

            subtitle={t('contact.formSubtitle')}

          />

          <TextInputField

            label={t('contact.name')}

            value={name}

            onChangeText={setName}

            placeholder={t('contact.namePlaceholder')}

          />

          <TextInputField

            label={t('contact.email')}

            value={email}

            onChangeText={setEmail}

            placeholder={t('booking.emailPlaceholder')}

            keyboardType="email-address"

            autoCapitalize="none"

          />

          <TextInputField

            label={t('contact.subject')}

            value={subject}

            onChangeText={setSubject}

            placeholder={t('contact.subjectPlaceholder')}

          />

          <TextInputField

            label={t('contact.message')}

            value={message}

            onChangeText={setMessage}

            placeholder={t('contact.messagePlaceholder')}

            multiline

            numberOfLines={4}

            style={styles.messageInput}

          />

          <AppButton

            title={t('common.sendMessage')}

            onPress={handleContactSubmit}

            variant="terracotta"

            fullWidth

            loading={loading}
            disabled={loading}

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

    padding: spacing.lg,

    paddingBottom: spacing.xxl,

  },

  contactCard: {

    flexDirection: 'row',

    alignItems: 'center',

    backgroundColor: colors.white,

    borderRadius: borderRadius.lg,

    padding: spacing.md,

    marginBottom: spacing.sm,

    ...shadows.card,

  },

  contactIcon: {

    width: 44,

    height: 44,

    borderRadius: 22,

    backgroundColor: colors.grayLight,

    alignItems: 'center',

    justifyContent: 'center',

    marginRight: spacing.md,

  },

  contactInfo: {

    flex: 1,

  },

  contactLabel: {

    ...typography.caption,

    color: colors.textMuted,

  },

  contactValue: {

    ...typography.body,

    fontSize: 14,

  },

  mapsButton: {

    marginTop: spacing.sm,

    marginBottom: spacing.xl,

  },

  messageInput: {

    minHeight: 100,

    textAlignVertical: 'top',

    paddingTop: spacing.sm,

  },

});

