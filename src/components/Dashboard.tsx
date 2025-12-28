import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Plant, PlantFormData } from '../types/plant';
import { PlantGrid } from './PlantGrid';
import { AddPlantModal } from './modals/AddPlantModal';
import { EditPlantModal } from './modals/EditPlantModal';
import { DeleteConfirmModal } from './modals/DeleteConfirmModal';
import { WateringHistoryModal } from './modals/WateringHistoryModal';

interface DashboardProps {
  plants: Plant[];
  onAddPlant: (data: PlantFormData) => void;
  onUpdatePlant: (id: string, data: PlantFormData) => void;
  onDeletePlant: (id: string) => void;
  onWaterPlant: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  plants,
  onAddPlant,
  onUpdatePlant,
  onDeletePlant,
  onWaterPlant
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingPlant, setEditingPlant] = useState<Plant | null>(null);
  const [deletingPlantId, setDeletingPlantId] = useState<string | null>(null);
  const [viewingHistoryPlant, setViewingHistoryPlant] = useState<Plant | null>(null);

  const deletingPlant = plants.find(p => p.id === deletingPlantId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Add Plant Button */}
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-forest-900">
            My Plants
          </h2>
          <p className="text-forest-600 mt-1">
            {plants.length} {plants.length === 1 ? 'plant' : 'plants'} in your collection
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-terracotta-500 hover:bg-terracotta-600 text-white font-medium rounded-md transition-all duration-200 organic-shadow-lg hover:organic-shadow-lg hover:scale-105 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          Add Plant
        </button>
      </div>

      {/* Plant Grid */}
      <PlantGrid
        plants={plants}
        onWater={onWaterPlant}
        onEdit={setEditingPlant}
        onDelete={setDeletingPlantId}
        onViewHistory={setViewingHistoryPlant}
      />

      {/* Modals */}
      <AddPlantModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={onAddPlant}
      />

      <EditPlantModal
        isOpen={!!editingPlant}
        plant={editingPlant}
        onClose={() => setEditingPlant(null)}
        onUpdate={onUpdatePlant}
      />

      <DeleteConfirmModal
        isOpen={!!deletingPlantId}
        plantName={deletingPlant?.name || ''}
        onClose={() => setDeletingPlantId(null)}
        onConfirm={() => {
          if (deletingPlantId) {
            onDeletePlant(deletingPlantId);
            setDeletingPlantId(null);
          }
        }}
      />

      <WateringHistoryModal
        isOpen={!!viewingHistoryPlant}
        plant={viewingHistoryPlant}
        onClose={() => setViewingHistoryPlant(null)}
      />
    </div>
  );
};
