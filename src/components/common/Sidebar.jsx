import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Map, BookOpen, MessageSquare, UserCircle, LogOut } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20}/> },
    { name: 'Roadmaps', path: '/dashboard/roadmap/se', icon: <Map size={20}/> },
    { name: 'Practice', path: '/dashboard/practice', icon: <BookOpen size={20}/> },
    { name: 'Mock Interview', path: '/dashboard/ai-mock', icon: <MessageSquare size={20}/> },
    { name: 'My Profile', path: '/dashboard/profile', icon: <UserCircle size={20}/> },
  ];

  return (
    <div className="menu p-4 w-80 min-h-full bg-base-100 text-base-content border-r border-base-300">
      <div className="flex items-center gap-3 px-4 py-6 mb-4">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-content font-black text-xl">P</div>
        <span className="text-2xl font-black italic tracking-tighter">PATHFINDER</span>
      </div>

      <ul className="space-y-2 flex-1">
        {menuItems.map((item) => (
          <li key={item.name}>
            <NavLink 
              to={item.path} 
              className={({ isActive }) => 
                `flex items-center gap-4 p-3 rounded-xl transition-all font-medium ${isActive ? 'bg-primary text-primary-content shadow-lg shadow-primary/30' : 'hover:bg-base-200 opacity-70 hover:opacity-100'}`
              }
            >
              {item.icon} {item.name}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-4 border-t border-base-300">
        <button className="btn btn-ghost btn-block justify-start gap-4 text-error hover:bg-error/10">
          <LogOut size={20} /> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;