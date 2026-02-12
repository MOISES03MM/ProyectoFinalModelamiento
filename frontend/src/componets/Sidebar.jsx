import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';

const Sidebar = () => {
  const { logout } = useAuth();
  const location = useLocation();

  const menuItems = [
    { name: 'Salones', path: '/salones', icon: '🏛️' },
    { name: 'Mis Reservas', path: '/reservas', icon: '📅' },
    { name: 'Agregar Bartender', path: '/agregar-bartender', icon: '🍸' },
    { name: 'Agregar DJ', path: '/agregar-dj', icon: '🎧' },
    { name: 'Agregar Salón', path: '/agregar-salon', icon: '🏰' },
    { name: 'Agregar Cliente', path: '/agregar-cliente', icon: '👤' },
  ];

  return (
    <div className="w-72 h-screen bg-[#11141d] text-gray-400 flex flex-col border-r border-gray-800 sticky top-0">
      <div className="p-8 flex items-center gap-2 text-[#f59e0b] text-2xl font-bold">
        <span>📅</span> <span>BookingPro</span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-4 px-5 py-3.5 rounded-xl transition-all ${
              location.pathname === item.path
                ? 'bg-[#f1a33c] text-[#0a0a0a] font-bold shadow-lg shadow-[#f1a33c]/20'
                : 'hover:bg-[#1e222d] hover:text-white'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>

      <button
        onClick={logout}
        className="p-8 flex items-center gap-3 hover:text-orange-400 transition-colors border-t border-gray-800 text-sm font-medium"
      >
        <span className="w-2 h-4 bg-orange-700 rounded-sm"></span>
        Cerrar sesión
      </button>
    </div>
  );
};

export default Sidebar;