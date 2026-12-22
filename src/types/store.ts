export type Store = {
  id: string;
  name: string;
  area: string;
  description: string;
  isSample: boolean;
  address?: string;
  openingHours?: string;
  facilities?: string[];
  directionsUrl?: string;
};