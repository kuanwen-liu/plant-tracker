import { Modal } from './Modal';
import { PlantForm } from '../PlantForm';
import type { Plant, PlantFormData } from '../../types/plant';

interface EditPlantModalProps {
  isOpen: boolean;
  plant: Plant | null;
  onClose: () => void;
  onUpdate: (plantId: string, data: PlantFormData) => void;
}

export const EditPlantModal: React.FC<EditPlantModalProps> = ({ isOpen, plant, onClose, onUpdate }) => {
  if (!plant) return null;

  const handleSubmit = (data: PlantFormData) => {
    onUpdate(plant.id, data);
    onClose();
  };

  const initialData: PlantFormData = {
    name: plant.name,
    species: plant.species,
    wateringFrequency: plant.wateringFrequency
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Plant">
      <PlantForm
        initialData={initialData}
        onSubmit={handleSubmit}
        onCancel={onClose}
        submitLabel="Save Changes"
      />
    </Modal>
  );
};
