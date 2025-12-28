import type { PlantStatus } from '../types/plant';
import { getStatusColorClasses } from '../utils/plantStatus';

interface PlantStatusBadgeProps {
  status: PlantStatus;
}

export const PlantStatusBadge: React.FC<PlantStatusBadgeProps> = ({ status }) => {
  const colorClasses = getStatusColorClasses(status);

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${colorClasses} transition-colors duration-200`}
    >
      {status}
    </span>
  );
};
