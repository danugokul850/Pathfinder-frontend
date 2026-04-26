import { Menu, Bell, LogOut, User, Settings } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <div className="navbar bg-base-100/80 backdrop-blur-md sticky top-0 z-30 border-b border-base-300 px-4 md:px-8">
      <div className="flex-none lg:hidden">
        <label htmlFor="my-drawer" className="btn btn-square btn-ghost">
          <Menu size={24} />
        </label>
      </div>

      <div className="flex-1">
        <h2 className="text-xl font-bold tracking-tight hidden md:block">PathFinder</h2>
      </div>

      <div className="flex-none gap-2 md:gap-4">
        {/* Notification Bell */}
        <button className="btn btn-ghost btn-circle">
          <div className="indicator">
            <Bell size={20} />
            <span className="badge badge-xs badge-primary indicator-item"></span>
          </div>
        </button>

        {/* Avatar Dropdown */}
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar placeholder online"
          >
            <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2 bg-primary text-primary-content">
              {user?.name ? (
                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&bold=true`}
                  alt={user.name}
                />
              ) : (
                <span className="text-sm font-bold">{initials}</span>
              )}
            </div>
          </div>

          <ul
            tabIndex={0}
            className="mt-3 z-[1] p-2 shadow-xl menu menu-sm dropdown-content bg-base-100 rounded-box w-56 border border-base-300"
          >
            <li className="px-3 py-2 border-b border-base-200 mb-1">
              <span className="font-bold text-sm block">{user?.name}</span>
              <span className="text-xs opacity-50 block">{user?.email}</span>
            </li>
            <li>
              <Link to="/dashboard/profile" className="gap-2">
                <User size={15} /> Profile
              </Link>
            </li>
            <li>
              <a className="gap-2">
                <Settings size={15} /> Settings
              </a>
            </li>
            <li>
              <button onClick={handleLogout} className="gap-2 text-error">
                <LogOut size={15} /> Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;