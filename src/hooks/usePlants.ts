import { useState, useEffect } from 'react';
import type { Plant, PlantFormData, SerializedPlant, WateringEvent } from '../types/plant';

const STORAGE_KEY = 'plant-tracker-plants';

export const usePlants = () => {
  const [plants, setPlants] = useState<Plant[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed: SerializedPlant[] = JSON.parse(stored);
        const deserialized: Plant[] = parsed.map(p => ({
          ...p,
          lastWateredDate: new Date(p.lastWateredDate),
          createdAt: new Date(p.createdAt),
          wateringHistory: p.wateringHistory.map(event => ({
            ...event,
            timestamp: new Date(event.timestamp)
          }))
        }));
        setPlants(deserialized);
      } catch (error) {
        console.error('Failed to parse plants from localStorage:', error);
      }
    }
  }, []);

  // Save to localStorage whenever plants change
  useEffect(() => {
    const serialized: SerializedPlant[] = plants.map(p => ({
      ...p,
      lastWateredDate: p.lastWateredDate.toISOString(),
      createdAt: p.createdAt.toISOString(),
      wateringHistory: p.wateringHistory.map(event => ({
        ...event,
        timestamp: event.timestamp.toISOString()
      }))
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
  }, [plants]);

  const addPlant = (data: PlantFormData) => {
    const now = new Date();
    const newPlant: Plant = {
      id: crypto.randomUUID(),
      ...data,
      lastWateredDate: now,
      wateringHistory: [{
        id: crypto.randomUUID(),
        timestamp: now
      }],
      createdAt: now
    };
    setPlants(prev => [...prev, newPlant]);
  };

  const updatePlant = (id: string, data: PlantFormData) => {
    setPlants(prev => prev.map(plant =>
      plant.id === id
        ? { ...plant, ...data }
        : plant
    ));
  };

  const deletePlant = (id: string) => {
    setPlants(prev => prev.filter(plant => plant.id !== id));
  };

  const waterPlant = (id: string) => {
    const now = new Date();
    setPlants(prev => prev.map(plant => {
      if (plant.id === id) {
        const newEvent: WateringEvent = {
          id: crypto.randomUUID(),
          timestamp: now
        };
        return {
          ...plant,
          lastWateredDate: now,
          wateringHistory: [newEvent, ...plant.wateringHistory]
        };
      }
      return plant;
    }));
  };

  return {
    plants,
    addPlant,
    updatePlant,
    deletePlant,
    waterPlant
  };
};
