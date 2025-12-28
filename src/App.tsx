import { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { NotificationBanner } from './components/NotificationBanner';
import { usePlants } from './hooks/usePlants';
import { needsWatering } from './utils/plantStatus';

function App() {
  const { plants, addPlant, updatePlant, deletePlant, waterPlant } = usePlants();
  const [showNotification, setShowNotification] = useState(true);

  const plantsNeedingWater = useMemo(() => {
    return plants.filter(needsWatering);
  }, [plants]);

  // Reset notification visibility when plants change
  useEffect(() => {
    setShowNotification(true);
  }, [plants]);

  return (
    <div className="min-h-screen">
      <Header />
      {plantsNeedingWater.length > 0 && showNotification && (
        <NotificationBanner
          plants={plantsNeedingWater}
          onDismiss={() => setShowNotification(false)}
        />
      )}
      <Dashboard
        plants={plants}
        onAddPlant={addPlant}
        onUpdatePlant={updatePlant}
        onDeletePlant={deletePlant}
        onWaterPlant={waterPlant}
      />
    </div>
  );
}

export default App;
