import React, { useState } from 'react';

import {

  View,

  Text,

  StyleSheet,

  ScrollView,

  Dimensions,

  NativeSyntheticEvent,

  NativeScrollEvent,

} from 'react-native';

import { Image } from 'expo-image';

import { useTranslation } from 'react-i18next';

import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { Ionicons } from '@expo/vector-icons';

import { Header, AppButton, SectionTitle, ContentContainer } from '../components';

import { useTranslatedRoom } from '../hooks/useTranslatedData';

import { colors, spacing, borderRadius, typography } from '../theme';

import { RootStackParamList } from '../navigation/types';



type Route = RouteProp<RootStackParamList, 'RoomDetail'>;

type Nav = NativeStackNavigationProp<RootStackParamList>;



const { width } = Dimensions.get('window');



export const RoomDetailScreen: React.FC = () => {

  const { t } = useTranslation();

  const { params } = useRoute<Route>();

  const navigation = useNavigation<Nav>();

  const room = useTranslatedRoom(params.roomId);

  const [activeIndex, setActiveIndex] = useState(0);



  if (!room) {

    return (

      <View style={styles.container}>

        <Header

          showBack

          onBack={() => navigation.goBack()}

          title={t('rooms.roomTitle')}

        />

        <View style={styles.notFound}>

          <Text style={styles.notFoundText}>{t('common.roomNotFound')}</Text>

        </View>

      </View>

    );

  }



  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {

    const index = Math.round(e.nativeEvent.contentOffset.x / width);

    setActiveIndex(index);

  };



  return (

    <View style={styles.container}>

      <Header showBack onBack={() => navigation.goBack()} title={room.name} />

      <ScrollView showsVerticalScrollIndicator={false}>

        <ScrollView

          horizontal

          pagingEnabled

          showsHorizontalScrollIndicator={false}

          onScroll={handleScroll}

          scrollEventThrottle={16}

        >

          {room.gallery.map((uri, index) => (

            <Image

              key={index}

              source={{ uri }}

              style={styles.galleryImage}

              contentFit="cover"

            />

          ))}

        </ScrollView>

        <View style={styles.dots}>

          {room.gallery.map((_, index) => (

            <View

              key={index}

              style={[styles.dot, index === activeIndex && styles.dotActive]}

            />

          ))}

        </View>



        <ContentContainer style={styles.content}>

          <Text style={styles.name}>{room.name}</Text>

          <View style={styles.capacityRow}>

            <Ionicons name="people" size={18} color={colors.primary} />

            <Text style={styles.capacity}>

              {t('common.capacity', { count: room.capacity })}

            </Text>

          </View>



          <SectionTitle title={t('common.description')} />

          <Text style={styles.description}>{room.description}</Text>



          <SectionTitle title={t('common.amenities')} />

          <View style={styles.amenitiesList}>

            {room.amenities.map((amenity) => (

              <View key={amenity} style={styles.amenityItem}>

                <Ionicons name="checkmark-circle" size={20} color={colors.primaryLight} />

                <Text style={styles.amenityText}>{amenity}</Text>

              </View>

            ))}

          </View>



          <AppButton

            title={t('common.requestBooking')}

            onPress={() =>

              navigation.navigate('MainTabs', {

                screen: 'Booking',

                params: { roomId: room.id, roomName: room.name },

              })

            }

            variant="terracotta"

            fullWidth

            style={styles.bookButton}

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

  galleryImage: {

    width,

    height: 280,

  },

  dots: {

    flexDirection: 'row',

    justifyContent: 'center',

    gap: 6,

    paddingVertical: spacing.sm,

    backgroundColor: colors.white,

  },

  dot: {

    width: 8,

    height: 8,

    borderRadius: 4,

    backgroundColor: colors.border,

  },

  dotActive: {

    backgroundColor: colors.primary,

    width: 20,

  },

  content: {

    padding: spacing.lg,

    paddingBottom: spacing.xxl,

  },

  name: {

    ...typography.h1,

    marginBottom: spacing.sm,

  },

  capacityRow: {

    flexDirection: 'row',

    alignItems: 'center',

    gap: spacing.xs,

    marginBottom: spacing.lg,

  },

  capacity: {

    ...typography.bodySmall,

    color: colors.textLight,

  },

  description: {

    ...typography.body,

    marginBottom: spacing.lg,

    lineHeight: 26,

  },

  amenitiesList: {

    marginBottom: spacing.xl,

    gap: spacing.sm,

  },

  amenityItem: {

    flexDirection: 'row',

    alignItems: 'center',

    gap: spacing.sm,

    backgroundColor: colors.white,

    padding: spacing.sm,

    borderRadius: borderRadius.sm,

  },

  amenityText: {

    ...typography.body,

    flex: 1,

  },

  bookButton: {

    marginTop: spacing.md,

  },

  notFound: {

    flex: 1,

    alignItems: 'center',

    justifyContent: 'center',

  },

  notFoundText: {

    ...typography.body,

    color: colors.textLight,

  },

});

