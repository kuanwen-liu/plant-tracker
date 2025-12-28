import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { usePlants } from './hooks/usePlants';

function App() {
  const { plants, addPlant, updatePlant, deletePlant, waterPlant } = usePlants();

  return (
    <div className="min-h-screen">
      <Header />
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
