import { useState } from 'react';
import type { FormEvent } from 'react';
import type { PlantFormData } from '../types/plant';

interface PlantFormProps {
  initialData?: PlantFormData;
  onSubmit: (data: PlantFormData) => void;
  onCancel: () => void;
  submitLabel?: string;
}

export const PlantForm: React.FC<PlantFormProps> = ({
  initialData = { name: '', species: '', wateringFrequency: 7 },
  onSubmit,
  onCancel,
  submitLabel = 'Add Plant'
}) => {
  const [formData, setFormData] = useState<PlantFormData>(initialData);
  const [errors, setErrors] = useState<Partial<PlantFormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<PlantFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Plant name is required';
    }

    if (!formData.species.trim()) {
      newErrors.species = 'Species is required';
    }

    if (formData.wateringFrequency <= 0) {
      newErrors.wateringFrequency = 0.1; // Just a marker for error state
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Plant Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-forest-800 mb-2">
          Plant Name
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={`w-full px-4 py-3 rounded-md border-2 ${
            errors.name ? 'border-terracotta-400' : 'border-forest-200/50'
          } bg-parchment-50 text-forest-900 placeholder-forest-400 focus:border-sage-500 focus:ring-0 transition-colors duration-200`}
          placeholder="e.g., Monstera Deliciosa"
        />
        {errors.name && <p className="mt-1 text-sm text-terracotta-600">{errors.name}</p>}
      </div>

      {/* Species */}
      <div>
        <label htmlFor="species" className="block text-sm font-medium text-forest-800 mb-2">
          Species
        </label>
        <input
          type="text"
          id="species"
          value={formData.species}
          onChange={(e) => setFormData({ ...formData, species: e.target.value })}
          className={`w-full px-4 py-3 rounded-md border-2 ${
            errors.species ? 'border-terracotta-400' : 'border-forest-200/50'
          } bg-parchment-50 text-forest-900 placeholder-forest-400 focus:border-sage-500 focus:ring-0 transition-colors duration-200`}
          placeholder="e.g., Swiss Cheese Plant"
        />
        {errors.species && <p className="mt-1 text-sm text-terracotta-600">{errors.species}</p>}
      </div>

      {/* Watering Frequency */}
      <div>
        <label htmlFor="frequency" className="block text-sm font-medium text-forest-800 mb-2">
          Watering Frequency (days)
        </label>
        <input
          type="number"
          id="frequency"
          min="1"
          value={formData.wateringFrequency}
          onChange={(e) => setFormData({ ...formData, wateringFrequency: parseInt(e.target.value) || 0 })}
          className={`w-full px-4 py-3 rounded-md border-2 ${
            errors.wateringFrequency ? 'border-terracotta-400' : 'border-forest-200/50'
          } bg-parchment-50 text-forest-900 placeholder-forest-400 focus:border-sage-500 focus:ring-0 transition-colors duration-200`}
          placeholder="7"
        />
        {errors.wateringFrequency && (
          <p className="mt-1 text-sm text-terracotta-600">Watering frequency must be at least 1 day</p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          className="flex-1 px-6 py-3 bg-terracotta-500 hover:bg-terracotta-600 text-white font-medium rounded-md transition-all duration-200 organic-shadow hover:organic-shadow-lg active:scale-95"
        >
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 bg-parchment-200 hover:bg-parchment-300 text-forest-800 font-medium rounded-md transition-all duration-200 active:scale-95"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};
