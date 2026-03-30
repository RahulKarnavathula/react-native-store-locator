import React, { memo } from 'react';
import { Marker, Callout } from 'react-native-maps';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Store } from '../types/store';

const CATEGORY_COLOR: Record<Store['category'], string> = {
  Grocery: '#10b981',
  Pharmacy: '#ef4444',
  Electronics: '#3b82f6',
  Restaurant: '#f59e0b',
  Retail: '#8b5cf6',
};

interface Props { store: Store; onSelect: (store: Store) => void; }

export const StoreMarker: React.FC<Props> = memo(({ store, onSelect }) => (
  <Marker
    coordinate={store.coordinates}
    pinColor={CATEGORY_COLOR[store.category]}
    accessibilityLabel={`${store.name}, ${store.category}`}
  >
    <Callout onPress={() => onSelect(store)} tooltip>
      <View style={s.callout}>
        <Text style={s.name}>{store.name}</Text>
        <Text style={s.meta}>{store.category} · {store.distance?.toFixed(1)} km</Text>
        <Text style={[s.status, store.isOpen ? s.open : s.closed]}>
          {store.isOpen ? 'Open Now' : 'Closed'}
        </Text>
        <Text style={s.action}>Tap for details →</Text>
      </View>
    </Callout>
  </Marker>
));
StoreMarker.displayName = 'StoreMarker';

const s = StyleSheet.create({
  callout: { width: 200, padding: 12, backgroundColor: '#fff', borderRadius: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 6, elevation: 4 },
  name: { fontWeight: '700', fontSize: 14, color: '#1a1a2e', marginBottom: 4 },
  meta: { fontSize: 12, color: '#6b7280', marginBottom: 4 },
  status: { fontSize: 12, fontWeight: '700', marginBottom: 6 },
  open: { color: '#10b981' },
  closed: { color: '#ef4444' },
  action: { fontSize: 11, color: '#4f46e5', fontWeight: '600' },
});
