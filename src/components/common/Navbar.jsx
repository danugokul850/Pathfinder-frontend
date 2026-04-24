import { Menu, Bell, User } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const Navbar = () => {
  const { user } = useAuth();

  return (
    <div className="navbar bg-base-100/80 backdrop-blur-md sticky top-0 z-30 border-b border-base-300 px-4 md:px-8">
      <div className="flex-none lg:hidden">
        <label htmlFor="my-drawer" className="btn btn-square btn-ghost">
          <Menu size={24} />
        </label>
      </div>
      
      <div className="flex-1">
        <h2 className="text-xl font-bold tracking-tight md:block hidden">PathFinder</h2>
      </div>

      <div className="flex-none gap-2 md:gap-4">
        <button className="btn btn-ghost btn-circle">
          <div className="indicator">
            <Bell size={20} />
            <span className="badge badge-xs badge-primary indicator-item"></span>
          </div>
        </button>

        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar online">
            <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
              <img src={`https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=random`} alt="profile" />
            </div>
          </div>
          <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow-xl menu menu-sm dropdown-content bg-base-100 rounded-box w-52 border border-base-300">
            <li className="menu-title"><span>{user?.name}</span></li>
            <li><a>Profile</a></li>
            <li><a>Settings</a></li>
            <li><a className="text-error">Logout</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;