import { Leaf } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-parchment-100/80 backdrop-blur-sm border-b-2 border-forest-200/30 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sage-100 flex items-center justify-center">
            <Leaf className="w-6 h-6 text-sage-700" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold text-forest-900">
              Plant Care Tracker
            </h1>
            <p className="text-sm text-forest-600">Nurture your indoor garden</p>
          </div>
        </div>
      </div>
    </header>
  );
};
