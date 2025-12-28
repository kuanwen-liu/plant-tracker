import { Modal } from './Modal';
import { AlertTriangle } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  plantName: string;
  onClose: () => void;
  onConfirm: () => void;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  plantName,
  onClose,
  onConfirm
}) => {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Delete Plant">
      <div className="space-y-5">
        <div className="flex items-start gap-4 p-4 bg-amber-50 border border-amber-200 rounded-md">
          <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-forest-800 font-medium mb-1">Are you sure?</p>
            <p className="text-sm text-forest-600">
              You're about to delete <span className="font-semibold">{plantName}</span> and all its watering history. This action cannot be undone.
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleConfirm}
            className="flex-1 px-6 py-3 bg-terracotta-500 hover:bg-terracotta-600 text-white font-medium rounded-md transition-all duration-200 organic-shadow hover:organic-shadow-lg active:scale-95"
          >
            Delete Plant
          </button>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-parchment-200 hover:bg-parchment-300 text-forest-800 font-medium rounded-md transition-all duration-200 active:scale-95"
          >
            Cancel
          </button>
        </div>
      </div>
    </Modal>
  );
};
