import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Store } from '../types/store';

interface Props { store: Store; onPress: (store: Store) => void; onDirections: (store: Store) => void; }

export const StoreCard: React.FC<Props> = memo(({ store, onPress, onDirections }) => (
  <TouchableOpacity style={s.card} onPress={() => onPress(store)}
    accessible accessibilityLabel={`${store.name}, ${store.distance?.toFixed(1)} km away`}
    accessibilityRole="button">
    <View style={s.header}>
      <Text style={s.name}>{store.name}</Text>
      <Text style={[s.status, store.isOpen ? s.open : s.closed]}>
        {store.isOpen ? 'Open' : 'Closed'}
      </Text>
    </View>
    <Text style={s.address}>{store.address}</Text>
    <View style={s.footer}>
      <Text style={s.meta}>⭐ {store.rating} · {store.distance?.toFixed(1)} km · {store.hours}</Text>
      <TouchableOpacity style={s.dirBtn} onPress={() => onDirections(store)}
        accessibilityLabel={`Get directions to ${store.name}`}>
        <Text style={s.dirBtnText}>Directions</Text>
      </TouchableOpacity>
    </View>
  </TouchableOpacity>
));
StoreCard.displayName = 'StoreCard';

const s = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  name: { fontWeight: '700', fontSize: 15, color: '#1a1a2e', flex: 1 },
  status: { fontWeight: '700', fontSize: 12 },
  open: { color: '#10b981' },
  closed: { color: '#ef4444' },
  address: { fontSize: 13, color: '#6b7280', marginBottom: 8 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  meta: { fontSize: 12, color: '#9ca3af', flex: 1 },
  dirBtn: { backgroundColor: '#4f46e5', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  dirBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});
