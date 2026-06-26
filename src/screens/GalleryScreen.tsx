import React, { useMemo, useState } from 'react';
import {
  Modal,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Text,
  useWindowDimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import {
  Header,
  GalleryImage,
  SectionTitle,
  ContentContainer,
  AnimatedEntrance,
} from '../components';
import { useTranslatedGallery } from '../hooks/useTranslatedData';
import { GalleryCategory } from '../types';
import { colors, spacing, borderRadius, typography } from '../theme';

export const GalleryScreen: React.FC = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | 'all'>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { width } = useWindowDimensions();
  const { categories, items } = useTranslatedGallery();
  const columns = width >= 768 ? 4 : 2;
  const itemSize = (Math.min(width, 960) - spacing.lg * 2 - spacing.xs * columns * 2) / columns;

  const filteredItems = useMemo(
    () =>
      activeCategory === 'all'
        ? items
        : items.filter((item) => item.category === activeCategory),
    [activeCategory, items],
  );

  const selectedItem =
    selectedIndex === null ? null : filteredItems[Math.max(0, Math.min(selectedIndex, filteredItems.length - 1))];

  const move = (direction: -1 | 1) => {
    if (selectedIndex === null) return;
    const next = (selectedIndex + direction + filteredItems.length) % filteredItems.length;
    setSelectedIndex(next);
  };

  return (
    <View style={styles.container}>
      <Header title={t('gallery.title')} subtitle={t('gallery.subtitle')} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ContentContainer>
          <AnimatedEntrance>
            <SectionTitle
              title={t('gallery.sectionTitle')}
              subtitle={t('gallery.sectionSubtitle')}
            />
          </AnimatedEntrance>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filters}
            contentContainerStyle={styles.filtersContent}
          >
            <TouchableOpacity
              style={[styles.filterChip, activeCategory === 'all' && styles.filterActive]}
              onPress={() => setActiveCategory('all')}
              accessibilityRole="button"
            >
              <Text
                style={[
                  styles.filterText,
                  activeCategory === 'all' && styles.filterTextActive,
                ]}
              >
                {t('common.all')}
              </Text>
            </TouchableOpacity>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.key}
                style={[
                  styles.filterChip,
                  activeCategory === cat.key && styles.filterActive,
                ]}
                onPress={() => setActiveCategory(cat.key)}
                accessibilityRole="button"
              >
                <Text
                  style={[
                    styles.filterText,
                    activeCategory === cat.key && styles.filterTextActive,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.grid}>
            {filteredItems.map((item, index) => (
              <AnimatedEntrance key={item.id} delay={index * 35} direction="up">
                <GalleryImage
                  uri={item.image}
                  title={item.title}
                  size={itemSize}
                  onPress={() => setSelectedIndex(index)}
                />
              </AnimatedEntrance>
            ))}
          </View>
        </ContentContainer>
      </ScrollView>

      <Modal
        visible={!!selectedItem}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedIndex(null)}
      >
        <View style={styles.lightbox}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setSelectedIndex(null)}
            accessibilityLabel={t('common.back')}
            accessibilityRole="button"
          >
            <Ionicons name="close" size={28} color={colors.white} />
          </TouchableOpacity>

          {selectedItem && (
            <>
              <Image source={{ uri: selectedItem.image }} style={styles.lightboxImage} contentFit="contain" />
              <Text style={styles.lightboxTitle}>{selectedItem.title}</Text>
              <View style={styles.lightboxControls}>
                <TouchableOpacity style={styles.navButton} onPress={() => move(-1)} accessibilityRole="button">
                  <Ionicons name="chevron-back" size={28} color={colors.white} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.navButton} onPress={() => move(1)} accessibilityRole="button">
                  <Ionicons name="chevron-forward" size={28} color={colors.white} />
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </Modal>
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
  filters: {
    marginBottom: spacing.md,
  },
  filtersContent: {
    gap: spacing.sm,
    paddingBottom: spacing.sm,
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  filterActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    ...typography.bodySmall,
    fontWeight: '500',
  },
  filterTextActive: {
    color: colors.white,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.xs,
  },
  lightbox: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  lightboxImage: {
    width: '100%',
    height: '74%',
  },
  lightboxTitle: {
    ...typography.h3,
    color: colors.white,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  closeButton: {
    position: 'absolute',
    top: spacing.xl,
    right: spacing.lg,
    zIndex: 2,
    padding: spacing.sm,
  },
  lightboxControls: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    top: '50%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  navButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
