import type { Plant } from '../types/plant';
import { PlantCard } from './PlantCard';
import { Sprout } from 'lucide-react';

interface PlantGridProps {
  plants: Plant[];
  onWater: (plantId: string) => void;
  onEdit: (plant: Plant) => void;
  onDelete: (plantId: string) => void;
  onViewHistory: (plant: Plant) => void;
}

export const PlantGrid: React.FC<PlantGridProps> = ({
  plants,
  onWater,
  onEdit,
  onDelete,
  onViewHistory
}) => {
  if (plants.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <div className="w-24 h-24 rounded-full bg-sage-100 flex items-center justify-center mb-6">
          <Sprout className="w-12 h-12 text-sage-600" />
        </div>
        <h3 className="font-display text-2xl font-semibold text-forest-900 mb-2">
          No plants yet
        </h3>
        <p className="text-forest-600 text-center max-w-md">
          Start your indoor garden by adding your first plant. Track watering schedules and keep your plants healthy!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {plants.map((plant, index) => (
        <PlantCard
          key={plant.id}
          plant={plant}
          onWater={onWater}
          onEdit={onEdit}
          onDelete={onDelete}
          onViewHistory={onViewHistory}
          index={index}
        />
      ))}
    </div>
  );
};
