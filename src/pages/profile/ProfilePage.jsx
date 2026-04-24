import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  School, 
  Mail, 
  Camera, 
  Save, 
  ShieldCheck, 
  ExternalLink,
  Briefcase
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Button from '../../components/common/Button';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  
  // Initial state from context
  const [formData, setFormData] = useState({
    name: user?.name || 'Gokul',
    college: user?.college || 'SVSU University',
    email: user?.email || 'gokul@student.edu',
    graduationYear: '2026',
    bio: 'Aspiring Full Stack Developer passionate about solving complex problems.'
  });

  const handleUpdate = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast.success('Profile updated successfully!');
    }, 1000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto space-y-6 pb-20"
    >
      {/* Profile Header with Banner */}
      <div className="relative h-48 bg-gradient-to-r from-primary via-secondary to-accent rounded-3xl overflow-hidden shadow-lg">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="absolute -bottom-16 left-8 flex items-end gap-6">
          <div className="avatar">
            <div className="w-32 h-32 rounded-3xl ring ring-base-100 ring-offset-4 bg-base-100 shadow-2xl">
              <img src={`https://ui-avatars.com/api/?name=${formData.name}&background=570df8&color=fff&size=256`} alt="avatar" />
              <button className="btn btn-circle btn-xs btn-primary absolute bottom-2 right-2 border-2 border-base-100">
                <Camera size={12} />
              </button>
            </div>
          </div>
          <div className="pb-4 hidden md:block">
            <h1 className="text-3xl font-black text-white drop-shadow-md">{formData.name}</h1>
            <div className="flex items-center gap-2 text-white/80 font-bold text-sm">
              <ShieldCheck size={16} className="text-success-content" /> Verified Student Profile
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-20">
        {/* Left Column: Form Settings */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card bg-base-100 border border-base-300 shadow-sm overflow-hidden">
            <div className="p-1 bg-primary"></div>
            <div className="card-body p-8">
              <h3 className="text-xl font-black flex items-center gap-2 mb-6 uppercase tracking-tighter">
                <User size={20} className="text-primary" /> Personal Information
              </h3>
              
              <form onSubmit={handleUpdate} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-control">
                    <label className="label text-xs font-black opacity-50 uppercase tracking-widest">Full Name</label>
                    <input 
                      type="text" className="input input-bordered focus:border-primary font-semibold" 
                      value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} 
                    />
                  </div>
                  <div className="form-control">
                    <label className="label text-xs font-black opacity-50 uppercase tracking-widest">University / College</label>
                    <input 
                      type="text" className="input input-bordered focus:border-primary font-semibold" 
                      value={formData.college} onChange={(e) => setFormData({...formData, college: e.target.value})}
                    />
                  </div>
                  <div className="form-control">
                    <label className="label text-xs font-black opacity-50 uppercase tracking-widest">Email Address</label>
                    <input 
                      type="email" className="input input-bordered opacity-60 cursor-not-allowed font-semibold" 
                      value={formData.email} disabled
                    />
                  </div>
                  <div className="form-control">
                    <label className="label text-xs font-black opacity-50 uppercase tracking-widest">Graduation Year</label>
                    <select className="select select-bordered font-semibold">
                      <option>2025</option>
                      <option selected>2026</option>
                      <option>2027</option>
                    </select>
                  </div>
                </div>

                <div className="form-control">
                  <label className="label text-xs font-black opacity-50 uppercase tracking-widest">Short Bio</label>
                  <textarea 
                    className="textarea textarea-bordered h-24 focus:border-primary font-medium" 
                    value={formData.bio} onChange={(e) => setFormData({...formData, bio: e.target.value})}
                  />
                </div>

                <div className="flex justify-end">
                  <Button type="submit" loading={loading} className="gap-2 px-8">
                    <Save size={18} /> Save Changes
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Right Column: Achievements & Career */}
        <div className="space-y-6">
          {/* Achievements Card */}
          <div className="card bg-base-100 border border-base-300 shadow-sm p-6">
            <h3 className="font-black text-sm uppercase tracking-widest mb-6 opacity-60">Badges & Achievements</h3>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="tooltip tooltip-primary" data-tip={`Achievement unlocked!`}>
                  <div className="w-full aspect-square bg-base-200 rounded-xl flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer hover:scale-110 active:scale-95 shadow-inner">
                    <span className="text-2xl">🏅</span>
                  </div>
                </div>
              ))}
              <div className="w-full aspect-square bg-base-200/50 rounded-xl border-2 border-dashed border-base-300 flex items-center justify-center">
                <span className="text-xs font-bold opacity-30">+3</span>
              </div>
            </div>
          </div>

          {/* Career Links Card */}
          <div className="card bg-neutral text-neutral-content p-6 shadow-xl">
            <h3 className="font-black text-sm uppercase tracking-widest mb-6 opacity-80 flex items-center gap-2">
              <Briefcase size={16} /> Professional Links
            </h3>
            <div className="space-y-3">
              <button className="btn btn-block btn-sm btn-outline text-white/80 border-white/20 hover:bg-white/10 justify-between group">
                LinkedIn <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="btn btn-block btn-sm btn-outline text-white/80 border-white/20 hover:bg-white/10 justify-between group">
                GitHub <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button className="btn btn-block btn-sm btn-outline text-white/80 border-white/20 hover:bg-white/10 justify-between group">
                Portfolio <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfilePage;