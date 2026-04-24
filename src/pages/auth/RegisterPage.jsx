import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { User, Mail, Lock, School, CheckSquare } from 'lucide-react';
import { registerUser } from '../../services/authService';
import Button from '../../components/common/Button';

const RegisterPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', college: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await registerUser(formData);
      toast.success('Account created successfully! Welcome to PathFinder.');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 py-12 px-4 auth-bg">
      <div className="card w-full max-w-2xl bg-base-100 shadow-2xl border border-base-300">
        <div className="card-body p-8 md:p-12">
          <div className="mb-8">
            <h2 className="text-3xl font-black tracking-tight">Join PathFinder</h2>
            <p className="text-base-content/60 mt-1 font-medium">Start your journey toward a top-tier tech role.</p>
          </div>

          <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="form-control md:col-span-2">
              <label className="label font-bold text-xs uppercase opacity-60">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3.5 opacity-40" size={18} />
                <input 
                  type="text" placeholder="Gokul" 
                  className="input input-bordered w-full pl-10"
                  onChange={(e) => setFormData({...formData, name: e.target.value})} required 
                />
              </div>
            </div>

            <div className="form-control md:col-span-2">
              <label className="label font-bold text-xs uppercase opacity-60">College Name</label>
              <div className="relative">
                <School className="absolute left-3 top-3.5 opacity-40" size={18} />
                <input 
                  type="text" placeholder="SVSU University" 
                  className="input input-bordered w-full pl-10"
                  onChange={(e) => setFormData({...formData, college: e.target.value})} required 
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label font-bold text-xs uppercase opacity-60">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 opacity-40" size={18} />
                <input 
                  type="email" placeholder="gokul@email.com" 
                  className="input input-bordered w-full pl-10"
                  onChange={(e) => setFormData({...formData, email: e.target.value})} required 
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label font-bold text-xs uppercase opacity-60">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 opacity-40" size={18} />
                <input 
                  type="password" placeholder="••••••••" 
                  className="input input-bordered w-full pl-10"
                  onChange={(e) => setFormData({...formData, password: e.target.value})} required 
                />
              </div>
            </div>

            <Button type="submit" loading={loading} className="md:col-span-2 mt-4 h-12 gap-2">
              Create Account <CheckSquare size={18} />
            </Button>
          </form>

          <p className="text-center mt-10 text-sm font-medium">
            Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;