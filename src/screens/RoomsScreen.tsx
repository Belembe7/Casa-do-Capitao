import React, { useMemo, useState } from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  Header,
  RoomCard,
  SectionTitle,
  ContentContainer,
  TextInputField,
  AnimatedEntrance,
} from '../components';
import { useTranslatedRooms } from '../hooks/useTranslatedData';
import { colors, spacing, typography, borderRadius } from '../theme';
import { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const RoomsScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<Nav>();
  const rooms = useTranslatedRooms();
  const [query, setQuery] = useState('');

  const filteredRooms = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rooms;
    return rooms.filter(
      (room) =>
        room.name.toLowerCase().includes(q) ||
        room.shortDescription.toLowerCase().includes(q) ||
        room.amenities.some((amenity) => amenity.toLowerCase().includes(q)),
    );
  }, [query, rooms]);

  return (
    <View style={styles.container}>
      <Header title={t('rooms.title')} subtitle={t('rooms.subtitle')} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ContentContainer>
          <AnimatedEntrance direction="up">
            <SectionTitle
              title={t('rooms.sectionTitle')}
              subtitle={t('rooms.sectionSubtitle')}
            />
            <Text style={styles.intro}>{t('rooms.intro')}</Text>
            <TextInputField
              label={t('rooms.searchLabel')}
              value={query}
              onChangeText={setQuery}
              placeholder={t('rooms.searchPlaceholder')}
              accessibilityLabel={t('rooms.searchLabel')}
            />
          </AnimatedEntrance>

          {filteredRooms.length === 0 && (
            <View style={styles.emptyState} accessibilityRole="summary">
              <Text style={styles.emptyTitle}>{t('rooms.noResults')}</Text>
              <Text style={styles.emptyText}>{t('rooms.noResultsHint')}</Text>
            </View>
          )}

          {filteredRooms.map((room, index) => (
            <AnimatedEntrance key={room.id} delay={index * 70}>
              <RoomCard
                room={room}
                onPressDetails={() => navigation.navigate('RoomDetail', { roomId: room.id })}
              />
            </AnimatedEntrance>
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
  intro: {
    ...typography.body,
    marginBottom: spacing.lg,
    color: colors.textLight,
  },
  emptyState: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyTitle: {
    ...typography.h3,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  emptyText: {
    ...typography.bodySmall,
    color: colors.textLight,
  },
});
