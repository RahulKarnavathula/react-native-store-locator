import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Coordinates } from '../../types/store';

interface MapState {
  userLocation: Coordinates | null;
  locationError: string | null;
  searchRadius: number; // km
  mapRegion: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  } | null;
}

const initialState: MapState = {
  userLocation: null,
  locationError: null,
  searchRadius: 5,
  mapRegion: null,
};

const mapSlice = createSlice({
  name: 'map',
  initialState,
  reducers: {
    setUserLocation(state, action: PayloadAction<Coordinates>) {
      state.userLocation = action.payload;
      state.locationError = null;
      state.mapRegion = {
        ...action.payload,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      };
    },
    setLocationError(state, action: PayloadAction<string>) {
      state.locationError = action.payload;
    },
    setSearchRadius(state, action: PayloadAction<number>) {
      state.searchRadius = action.payload;
    },
    setMapRegion(state, action: PayloadAction<MapState['mapRegion']>) {
      state.mapRegion = action.payload;
    },
  },
});

export const { setUserLocation, setLocationError, setSearchRadius, setMapRegion } = mapSlice.actions;
export default mapSlice.reducer;
