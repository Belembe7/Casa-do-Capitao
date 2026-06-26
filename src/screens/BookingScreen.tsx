import React, { useState, useEffect } from 'react';

import {

  View,

  StyleSheet,

  ScrollView,

  Text,

  TouchableOpacity,

} from 'react-native';

import { useTranslation } from 'react-i18next';

import { RouteProp, useRoute } from '@react-navigation/native';

import { Header, TextInputField, AppButton, SectionTitle, ContentContainer } from '../components';

import { useRoomNames } from '../hooks/useTranslatedData';

import { submitBooking } from '../services/bookingService';
import { useToast } from '../feedback/ToastContext';

import { colors, spacing, borderRadius, typography } from '../theme';

import { MainTabParamList } from '../navigation/types';



type Route = RouteProp<MainTabParamList, 'Booking'>;



export const BookingScreen: React.FC = () => {

  const { t } = useTranslation();
  const { showToast } = useToast();

  const { params } = useRoute<Route>();

  const roomNames = useRoomNames();



  const [fullName, setFullName] = useState('');

  const [email, setEmail] = useState('');

  const [phone, setPhone] = useState('');

  const [checkIn, setCheckIn] = useState('');

  const [checkOut, setCheckOut] = useState('');

  const [guests, setGuests] = useState('2');

  const [roomType, setRoomType] = useState(params?.roomName ?? '');

  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);

  const [showRoomPicker, setShowRoomPicker] = useState(false);



  useEffect(() => {

    if (params?.roomName) {

      setRoomType(params.roomName);

    }

  }, [params?.roomName]);



  const handleSubmit = async () => {
    if (loading) return;

    setLoading(true);

    try {

      const result = await submitBooking(

        {

          fullName,

          email,

          phone,

          checkIn,

          checkOut,

          guests: parseInt(guests, 10) || 0,

          roomType,

          message,

        },

        t,

      );



      if (result.success) {

        showToast('success', result.message);

        setFullName('');

        setEmail('');

        setPhone('');

        setCheckIn('');

        setCheckOut('');

        setGuests('2');

        setRoomType('');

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



  return (

    <View style={styles.container}>

      <Header title={t('booking.title')} subtitle={t('booking.subtitle')} />

      <ScrollView

        contentContainerStyle={styles.scroll}

        keyboardShouldPersistTaps="handled"

        showsVerticalScrollIndicator={false}

      >

        <ContentContainer>

          <SectionTitle

            title={t('booking.sectionTitle')}

            subtitle={t('booking.sectionSubtitle')}

          />



          <TextInputField

            label={t('booking.fullName')}

            value={fullName}

            onChangeText={setFullName}

            placeholder={t('booking.fullNamePlaceholder')}

            autoCapitalize="words"

          />

          <TextInputField

            label={t('booking.email')}

            value={email}

            onChangeText={setEmail}

            placeholder={t('booking.emailPlaceholder')}

            keyboardType="email-address"

            autoCapitalize="none"

          />

          <TextInputField

            label={t('booking.phone')}

            value={phone}

            onChangeText={setPhone}

            placeholder={t('booking.phonePlaceholder')}

            keyboardType="phone-pad"

          />

          <TextInputField

            label={t('booking.checkIn')}

            value={checkIn}

            onChangeText={setCheckIn}

            placeholder={t('booking.datePlaceholder')}

          />

          <TextInputField

            label={t('booking.checkOut')}

            value={checkOut}

            onChangeText={setCheckOut}

            placeholder={t('booking.datePlaceholder')}

          />

          <TextInputField

            label={t('booking.guests')}

            value={guests}

            onChangeText={setGuests}

            placeholder={t('booking.guestsPlaceholder')}

            keyboardType="number-pad"

          />



          <View style={styles.pickerContainer}>

            <Text style={styles.label}>{t('booking.roomType')}</Text>

            <TouchableOpacity

              style={styles.picker}

              onPress={() => setShowRoomPicker(!showRoomPicker)}

            >

              <Text style={roomType ? styles.pickerValue : styles.pickerPlaceholder}>

                {roomType || t('booking.roomTypePlaceholder')}

              </Text>

            </TouchableOpacity>

            {showRoomPicker && (

              <View style={styles.pickerOptions}>

                {roomNames.map((name) => (

                  <TouchableOpacity

                    key={name}

                    style={[

                      styles.pickerOption,

                      roomType === name && styles.pickerOptionActive,

                    ]}

                    onPress={() => {

                      setRoomType(name);

                      setShowRoomPicker(false);

                    }}

                  >

                    <Text

                      style={[

                        styles.pickerOptionText,

                        roomType === name && styles.pickerOptionTextActive,

                      ]}

                    >

                      {name}

                    </Text>

                  </TouchableOpacity>

                ))}

              </View>

            )}

          </View>



          <TextInputField

            label={t('booking.message')}

            value={message}

            onChangeText={setMessage}

            placeholder={t('booking.messagePlaceholder')}

            multiline

            numberOfLines={4}

            style={styles.messageInput}

          />



          <AppButton

            title={t('booking.submit')}

            onPress={handleSubmit}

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

  label: {

    ...typography.label,

    marginBottom: spacing.xs,

  },

  pickerContainer: {

    marginBottom: spacing.md,

  },

  picker: {

    backgroundColor: colors.white,

    borderWidth: 1,

    borderColor: colors.border,

    borderRadius: borderRadius.md,

    paddingHorizontal: spacing.md,

    paddingVertical: spacing.sm + 2,

    minHeight: 48,

    justifyContent: 'center',

  },

  pickerValue: {

    fontSize: 16,

    color: colors.text,

  },

  pickerPlaceholder: {

    fontSize: 16,

    color: colors.textMuted,

  },

  pickerOptions: {

    marginTop: spacing.xs,

    backgroundColor: colors.white,

    borderRadius: borderRadius.md,

    borderWidth: 1,

    borderColor: colors.border,

    overflow: 'hidden',

  },

  pickerOption: {

    padding: spacing.md,

    borderBottomWidth: 1,

    borderBottomColor: colors.border,

  },

  pickerOptionActive: {

    backgroundColor: colors.grayLight,

  },

  pickerOptionText: {

    ...typography.body,

  },

  pickerOptionTextActive: {

    color: colors.primary,

    fontWeight: '600',

  },

  messageInput: {

    minHeight: 100,

    textAlignVertical: 'top',

    paddingTop: spacing.sm,

  },

});

