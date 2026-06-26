import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  FlatList,
  TextInput,
  Platform,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '../i18n/languages';
import { changeLanguage } from '../i18n';
import { colors, spacing, borderRadius, typography } from '../theme';

interface LanguageSelectorProps {
  compact?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ compact = false }) => {
  const { t, i18n } = useTranslation();
  const [visible, setVisible] = useState(false);
  const [search, setSearch] = useState('');

  const currentLang = LANGUAGES.find((l) => l.code === i18n.language) ?? LANGUAGES[0];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return LANGUAGES;
    return LANGUAGES.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.nativeName.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q),
    );
  }, [search]);

  const handleSelect = async (code: string) => {
    await changeLanguage(code);
    setVisible(false);
    setSearch('');
  };

  return (
    <>
      <TouchableOpacity
        style={[styles.trigger, compact && styles.triggerCompact]}
        onPress={() => setVisible(true)}
        accessibilityLabel={t('common.selectLanguage')}
        accessibilityRole="button"
      >
        <Text style={[styles.flag, compact && styles.flagCompact]}>{currentLang.flag}</Text>
        {!compact && (
          <Text style={styles.triggerText} numberOfLines={1}>
            {currentLang.name}
          </Text>
        )}
        <Ionicons name="chevron-down" size={14} color={colors.white} />
      </TouchableOpacity>

      <Modal
        visible={visible}
        animationType="slide"
        transparent
        onRequestClose={() => setVisible(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setVisible(false)}>
          <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>{t('common.selectLanguage')}</Text>
              <TouchableOpacity
                onPress={() => setVisible(false)}
                accessibilityLabel={t('common.back')}
              >
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.searchBox}>
              <Ionicons name="search" size={18} color={colors.textMuted} />
              <TextInput
                style={styles.searchInput}
                placeholder={t('common.searchLanguage')}
                placeholderTextColor={colors.textMuted}
                value={search}
                onChangeText={setSearch}
                autoCorrect={false}
              />
            </View>

            <FlatList
              data={filtered}
              keyExtractor={(item) => item.code}
              showsVerticalScrollIndicator={false}
              style={styles.list}
              renderItem={({ item }) => {
                const isActive = item.code === i18n.language;
                return (
                  <TouchableOpacity
                    style={[styles.langItem, isActive && styles.langItemActive]}
                    onPress={() => handleSelect(item.code)}
                  >
                    <Text style={styles.langFlag}>{item.flag}</Text>
                    <View style={styles.langInfo}>
                      <Text style={[styles.langNative, isActive && styles.langTextActive]}>
                        {item.nativeName}
                      </Text>
                      <Text style={styles.langEnglish}>{item.name}</Text>
                    </View>
                    {isActive && (
                      <Ionicons name="checkmark-circle" size={22} color={colors.primary} />
                    )}
                  </TouchableOpacity>
                );
              }}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    maxWidth: 190,
    minHeight: 40,
  },
  triggerCompact: {
    paddingHorizontal: spacing.xs + 2,
    maxWidth: 44,
  },
  flag: {
    fontSize: 18,
  },
  flagCompact: {
    fontSize: 20,
  },
  triggerText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '600',
    fontSize: 12,
    maxWidth: 130,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    maxHeight: '80%',
    paddingBottom: Platform.OS === 'ios' ? spacing.xl : spacing.lg,
    ...Platform.select({
      web: {
        maxWidth: 480,
        alignSelf: 'center',
        width: '100%',
        borderRadius: borderRadius.xl,
        marginBottom: spacing.lg,
      },
    }),
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sheetTitle: {
    ...typography.h3,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    margin: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.grayLight,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    paddingVertical: spacing.sm,
    fontSize: 16,
    color: colors.text,
  },
  list: {
    paddingHorizontal: spacing.md,
  },
  langItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.md,
    marginBottom: spacing.xs,
  },
  langItemActive: {
    backgroundColor: colors.grayLight,
  },
  langFlag: {
    fontSize: 28,
    width: 36,
    textAlign: 'center',
  },
  langInfo: {
    flex: 1,
  },
  langNative: {
    ...typography.body,
    fontWeight: '500',
  },
  langTextActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  langEnglish: {
    ...typography.caption,
    color: colors.textMuted,
  },
});
