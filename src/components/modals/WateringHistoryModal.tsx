import { Modal } from './Modal';
import type { Plant } from '../../types/plant';
import { format, formatDistanceToNow } from 'date-fns';
import { Droplet } from 'lucide-react';

interface WateringHistoryModalProps {
  isOpen: boolean;
  plant: Plant | null;
  onClose: () => void;
}

export const WateringHistoryModal: React.FC<WateringHistoryModalProps> = ({ isOpen, plant, onClose }) => {
  if (!plant) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Watering History - ${plant.name}`}>
      {plant.wateringHistory.length === 0 ? (
        <div className="text-center py-8">
          <Droplet className="w-12 h-12 text-forest-300 mx-auto mb-3" />
          <p className="text-forest-600">No watering history yet</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {plant.wateringHistory.map((event, index) => (
            <div
              key={event.id}
              className="flex items-start gap-4 p-4 bg-parchment-50 rounded-lg border border-forest-200/30 hover:bg-sage-50/30 transition-colors duration-200"
            >
              <div className="flex-shrink-0 mt-1">
                <div className="w-8 h-8 rounded-full bg-sage-100 flex items-center justify-center">
                  <Droplet className="w-4 h-4 text-sage-600" />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-forest-800 font-medium">
                  {format(event.timestamp, 'EEEE, MMMM d, yyyy')}
                </p>
                <p className="text-sm text-forest-600">
                  {format(event.timestamp, 'h:mm a')} • {formatDistanceToNow(event.timestamp, { addSuffix: true })}
                </p>
              </div>
              {index === 0 && (
                <span className="px-2 py-1 text-xs font-medium bg-sage-100 text-sage-700 rounded">
                  Most Recent
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-forest-200/30">
        <p className="text-sm text-forest-600 text-center">
          Total waterings: <span className="font-semibold text-forest-800">{plant.wateringHistory.length}</span>
        </p>
      </div>
    </Modal>
  );
};
