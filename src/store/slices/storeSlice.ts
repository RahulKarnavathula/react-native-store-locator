import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Coordinates, Store } from '../../types/store';
import { storesService } from '../../services/storesService';

interface StoreState {
  items: Store[];
  selected: Store | null;
  searchQuery: string;
  categoryFilter: Store['category'] | 'All';
  loading: boolean;
  error: string | null;
}

const initialState: StoreState = {
  items: [],
  selected: null,
  searchQuery: '',
  categoryFilter: 'All',
  loading: false,
  error: null,
};

export const fetchNearbyStores = createAsyncThunk(
  'stores/fetchNearby',
  async (params: { location: Coordinates; radius: number }, { rejectWithValue }) => {
    try {
      return await storesService.getNearby(params.location, params.radius);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

const storeSlice = createSlice({
  name: 'stores',
  initialState,
  reducers: {
    setSelected(state, action: PayloadAction<Store | null>) {
      state.selected = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setCategoryFilter(state, action: PayloadAction<StoreState['categoryFilter']>) {
      state.categoryFilter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNearbyStores.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchNearbyStores.fulfilled, (state, { payload }) => { state.loading = false; state.items = payload; })
      .addCase(fetchNearbyStores.rejected, (state, { payload }) => { state.loading = false; state.error = payload as string; });
  },
});

export const { setSelected, setSearchQuery, setCategoryFilter } = storeSlice.actions;
export default storeSlice.reducer;
