
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Dumbbell, 
  Apple, 
  TrendingUp, 
  User, 
  ShieldCheck,
  LogOut 
} from 'lucide-react';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  userRole?: UserRole;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, userRole, onLogout }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: <Home size={20} />, label: 'Home' },
    { path: '/workouts', icon: <Dumbbell size={20} />, label: 'Workouts' },
    { path: '/diet', icon: <Apple size={20} />, label: 'Diet' },
    { path: '/progress', icon: <TrendingUp size={20} />, label: 'Stats' },
    { path: '/profile', icon: <User size={20} />, label: 'Profile' },
  ];

  if (userRole === UserRole.ADMIN) {
    navItems.push({ path: '/admin', icon: <ShieldCheck size={20} />, label: 'Admin' });
  }

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-black text-white relative overflow-hidden border-x border-zinc-800 shadow-2xl">
      {/* Header */}
      <header className="p-4 border-b border-zinc-800 flex justify-between items-center sticky top-0 bg-black z-10">
        <h1 className="text-xl font-bold italic tracking-tighter">
          FITWITH<span className="text-green-500 underline decoration-2 underline-offset-4">FAISAL</span>
        </h1>
        <button onClick={onLogout} className="text-zinc-400 hover:text-white transition-colors">
          <LogOut size={20} />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24 px-4 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-zinc-900 border-t border-zinc-800 px-2 py-3 z-50">
        <ul className="flex justify-around items-center">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link 
                to={item.path} 
                className={`flex flex-col items-center gap-1 transition-all ${
                  location.pathname === item.path ? 'text-green-500 scale-110' : 'text-zinc-500'
                }`}
              >
                {item.icon}
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Layout;
