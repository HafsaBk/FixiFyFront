import { 
  Home, 
  Truck, 
  User, 
  Settings, 
  LogOut,
  Menu,
  X,
  Clock
} from 'lucide-react';
import { useState } from 'react';
import svgPaths from "../import/svg-0eoghma0pk";

interface SidebarProps {
  activeItem?: string;
  onNavigate?: (page: string) => void;
}

export function Sidebar({ activeItem = 'dashboard', onNavigate }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: Home },
    { id: 'livraisons', label: 'Livraisons', icon: Truck },
    { id: 'historique', label: 'Historique', icon: Clock },
    { id: 'parametres', label: 'Paramètres', icon: Settings },
  ];

  const handleItemClick = (itemId: string) => {
    if (onNavigate) {
      onNavigate(itemId);
    }
    setIsOpen(false); // Close mobile menu after navigation
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-white rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={20} className="text-gray-700" /> : <Menu size={20} className="text-gray-700" />}
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 shadow-lg z-40 transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-6 flex items-center justify-center">
                <svg
                  className="w-8 h-6"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 30 24"
                >
                  <g clipPath="url(#clip0_logo)">
                    <path
                      d={svgPaths.p3d856570}
                      fill="#3B82F6"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_logo">
                      <path d="M0 0H30V24H0V0Z" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <h1 className="text-xl font-semibold text-gray-900">DeliveryPro</h1>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`
                    w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-200 group
                    ${isActive 
                      ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm' 
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900 hover:shadow-sm'
                    }
                  `}
                >
                  <Icon 
                    size={20} 
                    className={`
                      transition-colors duration-200
                      ${isActive ? 'text-blue-700' : 'text-gray-500 group-hover:text-gray-700'}
                    `} 
                  />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Logout Section */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left text-gray-700 hover:bg-white hover:text-gray-900 hover:shadow-sm transition-all duration-200 group">
              <LogOut size={20} className="text-gray-500 group-hover:text-red-500 transition-colors duration-200" />
              <span className="font-medium">Déconnexion</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}