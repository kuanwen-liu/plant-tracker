import { differenceInDays } from 'date-fns';
import type { Plant, PlantStatus } from '../types/plant';

export const calculatePlantStatus = (plant: Plant): PlantStatus => {
  const daysSinceWatering = differenceInDays(new Date(), plant.lastWateredDate);
  const percentage = (daysSinceWatering / plant.wateringFrequency) * 100;

  if (percentage <= 80) {
    return 'Healthy';
  } else if (percentage <= 100) {
    return 'Thirsty';
  } else {
    return 'Overdue';
  }
};

export const getDaysUntilWatering = (plant: Plant): number => {
  const daysSinceWatering = differenceInDays(new Date(), plant.lastWateredDate);
  return plant.wateringFrequency - daysSinceWatering;
};

export const getStatusColorClasses = (status: PlantStatus): string => {
  switch (status) {
    case 'Healthy':
      return 'bg-sage-100 text-sage-800 border-sage-200';
    case 'Thirsty':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'Overdue':
      return 'bg-terracotta-100 text-terracotta-800 border-terracotta-200';
  }
};

export const needsWatering = (plant: Plant): boolean => {
  const status = calculatePlantStatus(plant);
  return status === 'Thirsty' || status === 'Overdue';
};
