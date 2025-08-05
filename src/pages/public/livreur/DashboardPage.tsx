import Dashboard from "../../../components/livreur/Dashboard";

interface DashboardPageProps {
  onNavigate?: (page: string) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const handleVoirTout = () => {
    if (onNavigate) {
      onNavigate('livraisons');
    }
  };

  const handleHistorique = () => {
    if (onNavigate) {
      onNavigate('historique');
    }
  };

  return (
    <div 
      className="w-full h-full min-h-screen overflow-x-hidden" 
      onClick={(e) => {
        const target = e.target as HTMLElement;
        
        // Check if "Voir tout" was clicked
        if (target.textContent?.includes('Voir tout')) {
          e.preventDefault();
          handleVoirTout();
        }
        
        // Check if "Historique" was clicked
        if (target.textContent?.includes('Historique')) {
          e.preventDefault();
          handleHistorique();
        }
      }}
    >
      <div className="w-full max-w-full">
        <Dashboard />
      </div>
    </div>
  );
}