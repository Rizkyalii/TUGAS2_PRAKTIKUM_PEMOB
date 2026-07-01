import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { mataKuliahList } from '../data/jadwalData';
import { palette, colorForMatkul, theme } from '../theme';

export default function RingkasanMatkulScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Jadwal Kuliah</Text>
        <View style={styles.headerAccentRow}>
          <View style={[styles.accentDot, { backgroundColor: '#F6C863' }]} />
          <View style={[styles.accentDot, { backgroundColor: '#F5A683' }]} />
          <View style={[styles.accentDot, { backgroundColor: '#7FD9BB' }]} />
          <View style={[styles.accentDot, { backgroundColor: '#F2A0C4' }]} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.sectionTitle}>Mata kuliah semester ini</Text>

        {/* ==================== .map() digunakan di sini ==================== */}
        {mataKuliahList.map((matkul) => {
          const colorKey = colorForMatkul[matkul.nama] || 'purple';
          const c = palette[colorKey];
          return (
            <View
              key={matkul.id}
              style={[styles.card, { backgroundColor: c.bg, borderColor: c.border }]}
            >
              <View style={[styles.dot, { backgroundColor: c.border }]} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.matkulNama, { color: c.text }]}>{matkul.nama}</Text>
                <Text style={[styles.matkulInfo, { color: c.sub }]}>
                  {matkul.kode} · {matkul.sks} SKS · {matkul.dosen}
                </Text>
              </View>
            </View>
          );
        })}
        {/* ===================================================================== */}
      </ScrollView>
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
  container: { padding: 16 },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.muted,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  card: {
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  dot: { width: 8, height: 8, borderRadius: 4, marginTop: 5, marginRight: 10 },
  matkulNama: { fontSize: 15, fontWeight: '700', marginBottom: 4 },
  matkulInfo: { fontSize: 12.5 },
});
