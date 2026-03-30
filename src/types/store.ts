export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Store {
  id: string;
  name: string;
  address: string;
  coordinates: Coordinates;
  category: 'Retail' | 'Restaurant' | 'Pharmacy' | 'Grocery' | 'Electronics';
  phone: string;
  hours: string;
  rating: number;
  distance?: number; // km, calculated at runtime
  isOpen: boolean;
}

export interface RouteStep {
  instruction: string;
  distance: string;
}
