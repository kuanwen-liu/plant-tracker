import { Modal } from './Modal';
import { PlantForm } from '../PlantForm';
import type { PlantFormData } from '../../types/plant';

interface AddPlantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (data: PlantFormData) => void;
}

export const AddPlantModal: React.FC<AddPlantModalProps> = ({ isOpen, onClose, onAdd }) => {
  const handleSubmit = (data: PlantFormData) => {
    onAdd(data);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Plant">
      <PlantForm onSubmit={handleSubmit} onCancel={onClose} submitLabel="Add Plant" />
    </Modal>
  );
};
