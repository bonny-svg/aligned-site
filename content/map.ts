export type PropertyPin = {
  city: string;
  state: string;
  coordinates: [number, number]; // [longitude, latitude]
};

export const activeStates = ["Texas", "Oklahoma", "Arkansas", "Oregon", "Colorado"];

export const propertyPins: PropertyPin[] = [
  { city: "Beaverton", state: "OR", coordinates: [-122.8037, 45.4871] },
  { city: "Grand Junction", state: "CO", coordinates: [-108.5506, 39.0639] },
  { city: "Converse", state: "TX", coordinates: [-98.3126, 29.5085] },
  { city: "San Antonio", state: "TX", coordinates: [-98.4936, 29.4241] },
  { city: "Victoria", state: "TX", coordinates: [-97.0036, 28.8053] },
  { city: "Durant", state: "OK", coordinates: [-96.3708, 33.9940] },
  { city: "Tulsa", state: "OK", coordinates: [-95.9928, 36.1540] },
  { city: "Little Rock", state: "AR", coordinates: [-92.2896, 34.7465] },
];
