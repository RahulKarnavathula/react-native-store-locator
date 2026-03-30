import { useEffect } from 'react';
import { useAppDispatch } from '../store';
import { setUserLocation, setLocationError } from '../store/slices/mapSlice';
import { fetchNearbyStores } from '../store/slices/storeSlice';
import { getCurrentLocation } from '../services/locationService';
import { useAppSelector } from '../store';

export function useLocation() {
  const dispatch = useAppDispatch();
  const { userLocation, locationError, searchRadius } = useAppSelector((s) => s.map);

  useEffect(() => {
    getCurrentLocation()
      .then((coords) => {
        dispatch(setUserLocation(coords));
        dispatch(fetchNearbyStores({ location: coords, radius: searchRadius }));
      })
      .catch((err: Error) => dispatch(setLocationError(err.message)));
  }, [dispatch, searchRadius]);

  return { userLocation, locationError };
}
