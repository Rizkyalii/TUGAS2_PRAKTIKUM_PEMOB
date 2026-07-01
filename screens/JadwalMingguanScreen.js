import React from 'react';
import { View, Text, SectionList, StyleSheet, SafeAreaView } from 'react-native';
import { jadwalMingguan } from '../data/jadwalData';
import { palette, colorForHari, theme } from '../theme';

export default function JadwalMingguanScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Jadwal Mingguan</Text>
        <View style={styles.headerAccentRow}>
          <View style={[styles.accentDot, { backgroundColor: '#F6C863' }]} />
          <View style={[styles.accentDot, { backgroundColor: '#F5A683' }]} />
          <View style={[styles.accentDot, { backgroundColor: '#7FD9BB' }]} />
          <View style={[styles.accentDot, { backgroundColor: '#F2A0C4' }]} />
        </View>
      </View>

      <SectionList
        sections={jadwalMingguan}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={() => (
          <Text style={styles.listTitle}>Jadwal kuliah mingguan</Text>
        )}
        // Header setiap seksi (nama hari) — warna berbeda per hari, jelas menonjol
        renderSectionHeader={({ section: { title } }) => {
          const colorKey = colorForHari[title] || 'purple';
          const c = palette[colorKey];
          return (
            <View style={[styles.sectionHeader, { backgroundColor: c.border }]}>
              <Text style={styles.sectionHeaderText}>{title}</Text>
            </View>
          );
        }}
        renderItem={({ item, section }) => {
          const colorKey = colorForHari[section.title] || 'purple';
          const c = palette[colorKey];
          return (
            <View style={[styles.item, { backgroundColor: c.bg }]}>
              <Text style={[styles.itemTitle, { color: c.text }]}>{item.matkul}</Text>
              <Text style={[styles.itemSubtitle, { color: c.sub }]}>
                Ruang {item.ruang} · {item.jamMulai} – {item.jamSelesai}
              </Text>
            </View>
          );
        }}
        ItemSeparatorComponent={() => <View style={{ height: 6 }} />}
        stickySectionHeadersEnabled
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.bg },
  header: {
    paddingTop: 18,
    paddingBottom: 14,
    alignItems: 'center',
    backgroundColor: theme.headerBg,
  },
  headerTitle: { fontSize: 17, fontWeight: '700', color: theme.headerText },
  headerAccentRow: { flexDirection: 'row', gap: 6, marginTop: 10 },
  accentDot: { width: 16, height: 4, borderRadius: 2 },
  listContent: { paddingHorizontal: 12, paddingBottom: 16 },
  listTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.cardText,
    paddingVertical: 14,
    paddingHorizontal: 4,
  },
  sectionHeader: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginTop: 10,
    marginBottom: 6,
  },
  sectionHeaderText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  item: {
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  itemTitle: { fontSize: 14, fontWeight: '700' },
  itemSubtitle: { fontSize: 12.5, marginTop: 3 },
});
