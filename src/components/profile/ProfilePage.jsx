import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { User, School, Mail, Camera, Save } from 'lucide-react';
import Button from '../../components/common/Button';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const { user, setUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    college: user?.college || '',
    graduationYear: '2026'
  });

  const handleUpdate = (e) => {
    e.preventDefault();
    // Simulate API update
    toast.success('Profile synced with cloud!');
  };

  return (
    <div className="max-w-4xl">
      <div className="relative h-32 bg-gradient-to-r from-primary to-secondary rounded-2xl mb-16">
        <div className="absolute -bottom-12 left-8 flex items-end gap-6">
          <div className="avatar">
            <div className="w-24 h-24 rounded-2xl ring ring-base-100 ring-offset-4 bg-base-100">
              <img src={`https://ui-avatars.com/api/?name=${user?.name}&background=random&size=128`} />
            </div>
            <button className="btn btn-circle btn-xs btn-primary absolute -bottom-2 -right-2">
              <Camera size={12} />
            </button>
          </div>
          <div className="pb-2">
            <h1 className="text-2xl font-black">{user?.name}</h1>
            <p className="text-sm opacity-60 font-medium">{user?.college}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 card bg-base-100 border border-base-300 p-8 shadow-sm">
          <h3 className="text-lg font-bold mb-6">Account Settings</h3>
          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label text-xs font-bold opacity-50 uppercase">Full Name</label>
                <input 
                  type="text" className="input input-bordered focus:border-primary" 
                  value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} 
                />
              </div>
              <div className="form-control">
                <label className="label text-xs font-bold opacity-50 uppercase">University</label>
                <input 
                  type="text" className="input input-bordered focus:border-primary" 
                  value={formData.college} onChange={(e) => setFormData({...formData, college: e.target.value})}
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label text-xs font-bold opacity-50 uppercase">Graduation Year</label>
              <select className="select select-bordered w-full">
                <option>2025</option>
                <option selected>2026</option>
                <option>2027</option>
              </select>
            </div>

            <Button type="submit" className="gap-2">
              <Save size={18} /> Update Profile
            </Button>
          </form>
        </div>

        <div className="card bg-base-100 border border-base-300 p-6 shadow-sm h-fit">
          <h3 className="font-bold mb-4">Badges Earned</h3>
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="tooltip" data-tip={`Badge ${i} Title`}>
                <div className="w-full aspect-square bg-base-200 rounded-lg flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer">
                  🏅
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;