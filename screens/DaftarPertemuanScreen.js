import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import { pertemuanList } from '../data/jadwalData';
import { palette, colorForMatkul, theme } from '../theme';

export default function DaftarPertemuanScreen() {
  // Ganti array ini jadi [] untuk melihat tampilan ListEmptyComponent
  const data = pertemuanList;

  const renderItem = ({ item }) => {
    const colorKey = colorForMatkul[item.matkul] || 'purple';
    const c = palette[colorKey];
    return (
      <View style={styles.item}>
        <View style={[styles.dot, { backgroundColor: c.border }]} />
        <View style={{ flex: 1 }}>
          <Text style={styles.itemTitle}>
            {item.matkul} <Text style={{ color: c.sub }}>— Pertemuan {item.pertemuanKe}</Text>
          </Text>
          <Text style={styles.itemSubtitle}>
            {item.topik} · {item.tanggal}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
        <View style={styles.headerAccentRow}>
          <View style={[styles.accentDot, { backgroundColor: '#F6C863' }]} />
          <View style={[styles.accentDot, { backgroundColor: '#F5A683' }]} />
          <View style={[styles.accentDot, { backgroundColor: '#7FD9BB' }]} />
          <View style={[styles.accentDot, { backgroundColor: '#F2A0C4' }]} />
        </View>
      </View>

      <FlatList
        data={data}
        renderItem={renderItem}
        // 1. keyExtractor — key unik per item pertemuan
        keyExtractor={(item) => item.id}
        // 2. ItemSeparatorComponent — pemisah visual antar item
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        // 3. ListHeaderComponent — judul halaman di atas daftar
        ListHeaderComponent={() => (
          <View style={styles.listHeader}>
            <Text style={styles.listHeaderTitle}>Daftar pertemuan</Text>
            <Text style={styles.listHeaderSubtitle}>
              Total {data.length} pertemuan · Semester Ganjil
            </Text>
          </View>
        )}
        // 4. ListEmptyComponent — tampilan jika data kosong
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Belum ada data pertemuan.</Text>
          </View>
        )}
        contentContainerStyle={data.length === 0 ? { flexGrow: 1 } : styles.listContent}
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
  listContent: { paddingBottom: 16 },
  listHeader: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#F3EEFC',
  },
  listHeaderTitle: { fontSize: 15, fontWeight: '700', color: '#5B3E9C' },
  listHeaderSubtitle: { fontSize: 12, color: '#7C5FB8', marginTop: 2 },
  item: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: theme.bg,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  dot: { width: 7, height: 7, borderRadius: 4, marginTop: 6, marginRight: 10 },
  itemTitle: { fontSize: 14, fontWeight: '700', color: theme.cardText },
  itemSubtitle: { fontSize: 12.5, color: theme.muted, marginTop: 3 },
  separator: { height: 1, backgroundColor: '#EEE8DD', marginLeft: 16 },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  emptyText: { fontSize: 14, color: theme.muted },
});
