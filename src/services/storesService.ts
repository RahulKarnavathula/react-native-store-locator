import { Coordinates, Store } from '../types/store';
import { getDistanceKm } from './locationService';

// Mock store data — replace with real API in production
const MOCK_STORES: Store[] = [
  { id: '1', name: 'FreshMart Grocery', address: 'Jubilee Hills, Hyderabad', coordinates: { latitude: 17.4326, longitude: 78.4071 }, category: 'Grocery', phone: '+91-9876543210', hours: '7 AM – 10 PM', rating: 4.5, isOpen: true },
  { id: '2', name: 'MediPlus Pharmacy', address: 'Banjara Hills, Hyderabad', coordinates: { latitude: 17.4156, longitude: 78.4347 }, category: 'Pharmacy', phone: '+91-9876543211', hours: '8 AM – 9 PM', rating: 4.2, isOpen: true },
  { id: '3', name: 'TechZone Electronics', address: 'Hitech City, Hyderabad', coordinates: { latitude: 17.4435, longitude: 78.3772 }, category: 'Electronics', phone: '+91-9876543212', hours: '10 AM – 8 PM', rating: 4.7, isOpen: false },
  { id: '4', name: 'Spice Garden Restaurant', address: 'Madhapur, Hyderabad', coordinates: { latitude: 17.4503, longitude: 78.3912 }, category: 'Restaurant', phone: '+91-9876543213', hours: '11 AM – 11 PM', rating: 4.6, isOpen: true },
  { id: '5', name: 'Fashion Hub', address: 'Ameerpet, Hyderabad', coordinates: { latitude: 17.4372, longitude: 78.4483 }, category: 'Retail', phone: '+91-9876543214', hours: '10 AM – 9 PM', rating: 4.0, isOpen: true },
];

export const storesService = {
  async getNearby(location: Coordinates, radiusKm: number): Promise<Store[]> {
    // Simulate API delay
    await new Promise((r) => setTimeout(r, 600));
    return MOCK_STORES
      .map((s) => ({ ...s, distance: getDistanceKm(location, s.coordinates) }))
      .filter((s) => (s.distance ?? Infinity) <= radiusKm)
      .sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0));
  },
};
