import { Coordinates } from '../types/store';

const MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY ?? '';

export interface DirectionsResult {
  polylineCoords: Coordinates[];
  distanceText: string;
  durationText: string;
}

export async function getDirections(
  origin: Coordinates,
  destination: Coordinates
): Promise<DirectionsResult> {
  const url =
    `https://maps.googleapis.com/maps/api/directions/json` +
    `?origin=${origin.latitude},${origin.longitude}` +
    `&destination=${destination.latitude},${destination.longitude}` +
    `&key=${MAPS_API_KEY}`;

  const res = await fetch(url);
  const data = await res.json() as {
    routes: Array<{
      legs: Array<{ distance: { text: string }; duration: { text: string } }>;
      overview_polyline: { points: string };
    }>;
  };

  if (!data.routes.length) throw new Error('No route found');

  const route = data.routes[0];
  const leg = route.legs[0];

  return {
    polylineCoords: decodePolyline(route.overview_polyline.points),
    distanceText: leg.distance.text,
    durationText: leg.duration.text,
  };
}

function decodePolyline(encoded: string): Coordinates[] {
  const coords: Coordinates[] = [];
  let index = 0, lat = 0, lng = 0;
  while (index < encoded.length) {
    let b: number, shift = 0, result = 0;
    do { b = encoded.charCodeAt(index++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
    lat += result & 1 ? ~(result >> 1) : result >> 1;
    shift = 0; result = 0;
    do { b = encoded.charCodeAt(index++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
    lng += result & 1 ? ~(result >> 1) : result >> 1;
    coords.push({ latitude: lat / 1e5, longitude: lng / 1e5 });
  }
  return coords;
}
