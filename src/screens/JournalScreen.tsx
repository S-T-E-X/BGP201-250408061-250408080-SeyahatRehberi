import { useMemo, useState } from 'react';
import { Pressable, RefreshControl, SectionList, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import StateView from '../components/StateView';
import TextField from '../components/TextField';
import { getCity } from '../constants/cities';
import { FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../constants/theme';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import { createStyles } from '../hooks/createStyles';
import type { TabScreenProps } from '../navigation/types';
import type { JournalEntry } from '../types';
import { formatDate, formatMonth } from '../utils/date';
import { normalizeText } from '../utils/text';

/** Kayıtları aylara göre gruplar, yeni tarih üstte olur */
function groupByMonth(entries: JournalEntry[]): { title: string; data: JournalEntry[] }[] {
  const sections: { title: string; data: JournalEntry[] }[] = [];
  for (const entry of [...entries].sort((a, b) => b.date.localeCompare(a.date))) {
    const title = formatMonth(entry.date);
    const last = sections[sections.length - 1];
    if (last?.title === title) last.data.push(entry);
    else sections.push({ title, data: [entry] });
  }
  return sections;
}

export default function JournalScreen({ navigation }: TabScreenProps<'Journal'>) {
  const styles = useStyles();
  const { colors } = useTheme();
  const { journal } = useData();
  const [search, setSearch] = useState('');

  const sections = useMemo(() => {
    const term = normalizeText(search.trim());
    return groupByMonth(
      journal.items.filter((entry) =>
        normalizeText(`${entry.title} ${entry.text} ${getCity(entry.cityId)?.name ?? ''}`).includes(term),
      ),
    );
  }, [journal.items, search]);

  if (journal.error) {
    return <StateView icon="cloud-off-outline" title={journal.error} actionLabel="Tekrar dene" onAction={journal.reload} />;
  }
  if (journal.loading && journal.items.length === 0) return <StateView loading title="Günlüğün yükleniyor" />;

  const isEmpty = journal.items.length === 0;
  return (
    <SectionList
      sections={sections}
      keyExtractor={(entry) => entry.id}
      stickySectionHeadersEnabled={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.list}
      refreshControl={<RefreshControl refreshing={journal.loading} onRefresh={journal.reload} tintColor={colors.primary} />}
      ListHeaderComponent={
        isEmpty ? undefined : (
          <View style={styles.header}>
            <CustomButton label="Yeni not yaz" icon="pencil-outline" onPress={() => navigation.navigate('JournalForm')} />
            <TextField label="Notlarında ara" value={search} onChangeText={setSearch} autoCorrect={false} />
          </View>
        )
      }
      renderSectionHeader={({ section }) => <Text style={styles.month}>{section.title}</Text>}
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('JournalDetail', { entryId: item.id })}
          style={({ pressed }) => [styles.card, pressed && styles.pressed]}
        >
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.meta}>
            {[formatDate(item.date), getCity(item.cityId)?.name, item.photoIds.length ? `${item.photoIds.length} fotoğraf` : null]
              .filter(Boolean)
              .join(' · ')}
          </Text>
          <Text style={styles.text} numberOfLines={2}>
            {item.text}
          </Text>
        </Pressable>
      )}
      ListEmptyComponent={
        isEmpty ? (
          <StateView
            icon="notebook-outline"
            title="Günlüğün boş"
            message="Gezdiğin yerleri ve aklında kalanları yazmaya başla."
            actionLabel="İlk notunu yaz"
            onAction={() => navigation.navigate('JournalForm')}
          />
        ) : (
          <StateView icon="text-search" title="Eşleşen not yok" message="Başka bir kelime dene." />
        )
      }
    />
  );
}

const useStyles = createStyles((colors) => ({
  list: { flexGrow: 1, padding: SPACING.lg, gap: SPACING.md },
  header: { gap: SPACING.md },
  month: { marginTop: SPACING.md, fontSize: FONT_SIZE.lg, fontWeight: FONT_WEIGHT.bold, color: colors.text },
  card: {
    gap: SPACING.xs,
    padding: SPACING.lg,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  pressed: { opacity: 0.8 },
  title: { fontSize: FONT_SIZE.md, fontWeight: FONT_WEIGHT.bold, color: colors.text },
  meta: { fontSize: FONT_SIZE.sm, color: colors.primary },
  text: { fontSize: FONT_SIZE.md, color: colors.muted },
}));
