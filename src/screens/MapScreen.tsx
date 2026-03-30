import React, { useCallback, useMemo, useRef } from 'react';
import { View, TextInput, FlatList, Text, ActivityIndicator, StyleSheet } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { useAppDispatch, useAppSelector } from '../store';
import { setMapRegion } from '../store/slices/mapSlice';
import { setCategoryFilter, setSearchQuery, setSelected } from '../store/slices/storeSlice';
import { StoreMarker } from '../components/StoreMarker';
import { StoreCard } from '../components/StoreCard';
import { useLocation } from '../hooks/useLocation';
import { Store } from '../types/store';

const CATEGORIES: Array<Store['category'] | 'All'> = ['All', 'Grocery', 'Pharmacy', 'Electronics', 'Restaurant', 'Retail'];

export const MapScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { userLocation, locationError } = useLocation();
  const { mapRegion } = useAppSelector((s) => s.map);
  const { items, searchQuery, categoryFilter, loading, error } = useAppSelector((s) => s.stores);
  const mapRef = useRef<MapView>(null);

  const filtered = useMemo(() => items.filter((store) => {
    const matchSearch = store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = categoryFilter === 'All' || store.category === categoryFilter;
    return matchSearch && matchCategory;
  }), [items, searchQuery, categoryFilter]);

  const handleStoreSelect = useCallback((store: Store) => {
    dispatch(setSelected(store));
    mapRef.current?.animateToRegion({ ...store.coordinates, latitudeDelta: 0.01, longitudeDelta: 0.01 }, 500);
  }, [dispatch]);

  return (
    <View style={s.container}>
      <MapView ref={mapRef} style={s.map} region={mapRegion ?? undefined} showsUserLocation showsMyLocationButton>
        {userLocation && <Marker coordinate={userLocation} title="You" pinColor="#4f46e5" />}
        {filtered.map((store) => <StoreMarker key={store.id} store={store} onSelect={handleStoreSelect} />)}
      </MapView>

      <View style={s.panel}>
        <TextInput
          style={s.search}
          placeholder="Search stores..."
          value={searchQuery}
          onChangeText={(q) => dispatch(setSearchQuery(q))}
          accessible accessibilityLabel="Search stores"
          clearButtonMode="while-editing"
        />

        <FlatList
          horizontal showsHorizontalScrollIndicator={false}
          data={CATEGORIES}
          keyExtractor={(c) => c}
          renderItem={({ item }) => (
            <Text
              style={[s.chip, categoryFilter === item && s.chipActive]}
              onPress={() => dispatch(setCategoryFilter(item))}>
              {item}
            </Text>
          )}
          style={s.chips}
        />

        {locationError && <Text style={s.error} accessibilityRole="alert">{locationError}</Text>}
        {error && <Text style={s.error} accessibilityRole="alert">{error}</Text>}

        {loading
          ? <ActivityIndicator size="large" color="#4f46e5" style={s.loader} />
          : <FlatList
              data={filtered}
              keyExtractor={(s) => s.id}
              renderItem={({ item }) => <StoreCard store={item} onPress={handleStoreSelect} onDirections={handleStoreSelect} />}
              ListEmptyComponent={<Text style={s.empty}>No stores found nearby.</Text>}
              contentContainerStyle={s.list}
            />
        }
      </View>
    </View>
  );
};

const s = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  panel: { position: 'absolute', bottom: 0, left: 0, right: 0, maxHeight: '50%', backgroundColor: '#f8fafc', borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingTop: 12, paddingHorizontal: 16 },
  search: { backgroundColor: '#fff', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, fontSize: 15, borderWidth: 1, borderColor: '#e5e7eb', marginBottom: 8 },
  chips: { marginBottom: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 50, backgroundColor: '#e5e7eb', color: '#374151', fontSize: 13, fontWeight: '600', marginRight: 8 },
  chipActive: { backgroundColor: '#4f46e5', color: '#fff' },
  loader: { marginTop: 24 },
  list: { paddingBottom: 24 },
  empty: { textAlign: 'center', color: '#9ca3af', marginTop: 24 },
  error: { color: '#ef4444', fontSize: 13, marginBottom: 8 },
});
