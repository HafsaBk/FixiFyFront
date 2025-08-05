import { useState } from 'react';
import { Sidebar } from '../../../pages/public/livreur/Sidebar';
import { DashboardPage } from '../../../pages/public/livreur/DashboardPage';
import { LivraisonsPage } from '../../../pages/public/livreur/LivraisonsPage';
import { HistoriquePage } from '../../../pages/public/livreur/HistoriquePage';

export function LivreurLayout() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage onNavigate={handleNavigate} />;
      case 'livraisons':
        return <LivraisonsPage />;
      case 'historique':
        return <HistoriquePage />;
      case 'parametres':
        return (
          <div className="flex items-center justify-center h-full min-h-screen lg:min-h-0">
            <div className="text-center p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Paramètres</h2>
              <p className="text-gray-600">Page des paramètres en cours de développement</p>
            </div>
          </div>
        );
      default:
        return <DashboardPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activeItem={currentPage} onNavigate={handleNavigate} />
      <main className="lg:ml-64 min-h-screen">
        <div className="pt-16 lg:pt-0 h-full min-h-screen">
          {renderCurrentPage()}
        </div>
      </main>
    </div>
  );
}
