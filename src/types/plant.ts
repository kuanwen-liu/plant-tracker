export interface WateringEvent {
  id: string;
  timestamp: Date;
  notes?: string;
}

export interface Plant {
  id: string;
  name: string;
  species: string;
  wateringFrequency: number; // in days
  lastWateredDate: Date;
  wateringHistory: WateringEvent[];
  createdAt: Date;
}

export type PlantStatus = 'Healthy' | 'Thirsty' | 'Overdue';

export interface PlantFormData {
  name: string;
  species: string;
  wateringFrequency: number;
}

// Helper type for localStorage serialization
export interface SerializedPlant extends Omit<Plant, 'lastWateredDate' | 'createdAt' | 'wateringHistory'> {
  lastWateredDate: string;
  createdAt: string;
  wateringHistory: Array<Omit<WateringEvent, 'timestamp'> & { timestamp: string }>;
}
