import { useMemo } from 'react';
import type { Plant, PlantStatus } from '../types/plant';
import { calculatePlantStatus } from '../utils/plantStatus';

export const usePlantStatus = (plant: Plant): PlantStatus => {
  return useMemo(() => calculatePlantStatus(plant), [plant.lastWateredDate, plant.wateringFrequency]);
};
