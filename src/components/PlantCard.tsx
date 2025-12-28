import { Droplet, Edit2, Trash2, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import type { Plant } from '../types/plant';
import { PlantStatusBadge } from './PlantStatusBadge';
import { usePlantStatus } from '../hooks/usePlantStatus';
import { getDaysUntilWatering } from '../utils/plantStatus';

interface PlantCardProps {
  plant: Plant;
  onWater: (plantId: string) => void;
  onEdit: (plant: Plant) => void;
  onDelete: (plantId: string) => void;
  onViewHistory: (plant: Plant) => void;
  index?: number;
}

export const PlantCard: React.FC<PlantCardProps> = ({
  plant,
  onWater,
  onEdit,
  onDelete,
  onViewHistory,
  index = 0
}) => {
  const status = usePlantStatus(plant);
  const daysUntil = getDaysUntilWatering(plant);
  const lastWateredText = formatDistanceToNow(plant.lastWateredDate, { addSuffix: true });

  const getWateringMessage = () => {
    if (daysUntil > 0) {
      return `Water in ${daysUntil} ${daysUntil === 1 ? 'day' : 'days'}`;
    } else if (daysUntil === 0) {
      return 'Water today';
    } else {
      return `${Math.abs(daysUntil)} ${Math.abs(daysUntil) === 1 ? 'day' : 'days'} overdue`;
    }
  };

  return (
    <div
      className="bg-parchment-100 rounded-lg border-2 border-forest-200/30 p-6 card-texture organic-shadow hover:organic-shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Header with Plant Name and Status */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-display text-2xl font-semibold text-forest-900 mb-1 text-balance">
            {plant.name}
          </h3>
          <p className="text-forest-600 italic text-sm">{plant.species}</p>
        </div>
        <PlantStatusBadge status={status} />
      </div>

      {/* Watering Info */}
      <div className="mb-5 pb-5 border-b border-forest-200/30">
        <div className="flex items-center gap-2 text-sm text-forest-700 mb-1">
          <Droplet className="w-4 h-4" />
          <span>Last watered {lastWateredText}</span>
        </div>
        <p className={`text-sm font-medium ${
          daysUntil < 0 ? 'text-terracotta-600' : daysUntil === 0 ? 'text-amber-600' : 'text-sage-600'
        }`}>
          {getWateringMessage()}
        </p>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => onWater(plant.id)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-terracotta-500 hover:bg-terracotta-600 text-white font-medium rounded-md transition-all duration-200 organic-shadow-lg hover:scale-105 active:scale-95"
          aria-label={`Water ${plant.name}`}
        >
          <Droplet className="w-4 h-4" />
          Water Now
        </button>
        <button
          onClick={() => onViewHistory(plant)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-sage-100 hover:bg-sage-200 text-sage-800 font-medium rounded-md transition-all duration-200 active:scale-95"
          aria-label={`View watering history for ${plant.name}`}
        >
          <Clock className="w-4 h-4" />
          History
        </button>
        <button
          onClick={() => onEdit(plant)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-parchment-200 hover:bg-parchment-300 text-forest-800 font-medium rounded-md transition-all duration-200 active:scale-95"
          aria-label={`Edit ${plant.name}`}
        >
          <Edit2 className="w-4 h-4" />
          Edit
        </button>
        <button
          onClick={() => onDelete(plant.id)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-parchment-200 hover:bg-terracotta-100 hover:text-terracotta-700 text-forest-700 font-medium rounded-md transition-all duration-200 active:scale-95"
          aria-label={`Delete ${plant.name}`}
        >
          <Trash2 className="w-4 h-4" />
          Delete
        </button>
      </div>
    </div>
  );
};
