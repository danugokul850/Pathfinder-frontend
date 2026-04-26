import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Map, BookOpen, MessageSquare, UserCircle, LogOut, Brain } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const Sidebar = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const closeDrawer = () => {
    const drawer = document.getElementById('my-drawer');
    if (drawer) drawer.checked = false;
  };

  const menuItems = [
    { name: 'Dashboard',     path: '/dashboard',           icon: <LayoutDashboard size={20} /> },
    { name: 'Roadmaps',      path: '/dashboard/roadmap/se',icon: <Map size={20} /> },
    { name: 'Practice',      path: '/dashboard/practice',  icon: <BookOpen size={20} /> },
    { name: 'AI Assistant',  path: '/dashboard/ai',        icon: <Brain size={20} /> },
    { name: 'Mock Interview', path: '/dashboard/ai-mock',  icon: <MessageSquare size={20} /> },
    { name: 'My Profile',    path: '/dashboard/profile',   icon: <UserCircle size={20} /> },
  ];

  return (
    <div className="menu p-4 w-80 min-h-full bg-base-100 text-base-content border-r border-base-300 flex flex-col">
      
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-6 mb-4">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-content font-black text-xl">
          P
        </div>
        <span className="text-2xl font-black italic tracking-tighter">PATHFINDER</span>
      </div>

      {/* User chip */}
      {user && (
        <div className="flex items-center gap-3 px-4 py-3 mb-4 bg-base-200 rounded-xl">
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&bold=true`}
            alt={user.name}
            className="w-8 h-8 rounded-full"
          />
          <div className="overflow-hidden">
            <p className="text-sm font-bold truncate">{user.name}</p>
            <p className="text-xs opacity-50 truncate">{user?.career?.domain || 'Student'}</p>
          </div>
        </div>
      )}

      {/* Nav Links */}
      <ul className="space-y-1 flex-1">
        {menuItems.map((item) => (
          <li key={item.name}>
            <NavLink
              to={item.path}
              end={item.path === '/dashboard'}
              onClick={closeDrawer}
              className={({ isActive }) =>
                `flex items-center gap-4 p-3 rounded-xl transition-all font-medium ${
                  isActive
                    ? 'bg-primary text-primary-content shadow-lg shadow-primary/30'
                    : 'hover:bg-base-200 opacity-70 hover:opacity-100'
                }`
              }
            >
              {item.icon} {item.name}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Logout */}
      <div className="mt-auto pt-4 border-t border-base-300">
        <button
          onClick={handleLogout}
          className="btn btn-ghost btn-block justify-start gap-4 text-error hover:bg-error/10"
        >
          <LogOut size={20} /> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;