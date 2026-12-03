import { Home, Compass, PlusCircle, LayoutGrid, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function BottomNav() {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Ana Sayfa' },
    { path: '/explore', icon: Compass, label: 'Keşfet' },
    { path: '/add', icon: PlusCircle, label: '', isAction: true },
    { path: '/concepts', icon: LayoutGrid, label: 'Konsept' },
    { path: '/profile', icon: User, label: 'Profil' },
  ];

  return (
    <nav className="fixed bottom-0 w-full bg-white border-t border-gray-200 flex justify-around p-3 z-50">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 ${
              item.isAction
                ? 'bg-secondary text-white p-3 rounded-full -mt-6 shadow-lg'
                : isActive
                ? 'text-primary'
                : 'text-gray-400'
            }`}
          >
            <item.icon size={item.isAction ? 28 : 24} />
            {item.label && <span className="text-xs font-medium">{item.label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
