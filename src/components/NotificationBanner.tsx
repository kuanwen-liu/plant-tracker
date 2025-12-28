import { useMemo } from 'react';
import { AlertCircle, X } from 'lucide-react';
import type { Plant } from '../types/plant';
import { calculatePlantStatus } from '../utils/plantStatus';

interface NotificationBannerProps {
  plants: Plant[];
  onDismiss: () => void;
}

export const NotificationBanner: React.FC<NotificationBannerProps> = ({ plants, onDismiss }) => {
  if (plants.length === 0) return null;

  const { overduePlants, thirstyPlants } = useMemo(() => {
    const overdue: Plant[] = [];
    const thirsty: Plant[] = [];

    plants.forEach(plant => {
      const status = calculatePlantStatus(plant);
      if (status === 'Overdue') {
        overdue.push(plant);
      } else if (status === 'Thirsty') {
        thirsty.push(plant);
      }
    });

    return { overduePlants: overdue, thirstyPlants: thirsty };
  }, [plants]);

  return (
    <div
      className="bg-amber-100 border-b-2 border-amber-400 animate-slide-down"
      role="alert"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div className="flex-shrink-0 mt-0.5">
            <AlertCircle className="w-6 h-6 text-amber-700" />
          </div>

          {/* Content */}
          <div className="flex-1">
            <h3 className="font-semibold text-amber-900 mb-1">
              {plants.length} {plants.length === 1 ? 'plant needs' : 'plants need'} watering!
            </h3>
            <div className="text-sm text-amber-800">
              {overduePlants.length > 0 && (
                <p className="font-medium">
                  <span className="text-terracotta-700">Overdue:</span>{' '}
                  {overduePlants.map(p => p.name).join(', ')}
                </p>
              )}
              {thirstyPlants.length > 0 && (
                <p>
                  <span className="font-medium">Due today:</span>{' '}
                  {thirstyPlants.map(p => p.name).join(', ')}
                </p>
              )}
            </div>
          </div>

          {/* Dismiss Button */}
          <button
            onClick={onDismiss}
            className="flex-shrink-0 p-1 rounded-md hover:bg-amber-200 transition-colors duration-200 text-amber-700 hover:text-amber-900"
            aria-label="Dismiss notification"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
