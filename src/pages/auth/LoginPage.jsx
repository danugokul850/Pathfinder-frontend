import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { Mail, Lock, ArrowRight, Github } from 'lucide-react';
import { loginUser } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';
import Button from '../../components/common/Button';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await loginUser({ email, password });

      // data here = axios response.data = your backend's full response object
      // backend sends: { success: true, message: "...", data: { token, user } }
      login(data.data.token, data.data.user);
      toast.success(`Welcome back, ${data.data.user.name}!`);
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-base-100">
      {/* Visual Side */}
      <div className="hidden lg:flex bg-primary items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-90" />
        <div className="relative z-10 text-primary-content max-w-md">
          <h1 className="text-6xl font-black italic tracking-tighter mb-6">PATHFINDER</h1>
          <p className="text-xl opacity-80 leading-relaxed">
            "The best way to predict the future is to create it." Master your placement journey today.
          </p>
        </div>
      </div>

      {/* Form Side */}
      <div className="flex items-center justify-center p-8 lg:p-16 auth-bg">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <h2 className="text-3xl font-black">Login</h2>
            <p className="text-base-content/60 mt-2">Enter your credentials to access your roadmap.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="form-control">
              <label className="label font-bold text-xs uppercase opacity-60">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 opacity-40" size={18} />
                <input
                  type="email"
                  placeholder="gokul@university.edu"
                  className="input input-bordered w-full pl-10 focus:border-primary"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label flex justify-between">
                <span className="label-text font-bold text-xs uppercase opacity-60">Password</span>
                <Link to="/auth/forgot-password" className="text-xs text-primary hover:underline font-bold">Forgot?</Link>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 opacity-40" size={18} />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="input input-bordered w-full pl-10 focus:border-primary"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <Button type="submit" loading={loading} className="w-full h-12 gap-2">
              Sign In <ArrowRight size={18} />
            </Button>
          </form>

          <div className="divider my-8 text-xs opacity-50 font-bold uppercase">Social Login</div>
          <button className="btn btn-outline btn-block gap-3">
            <Github size={18} /> Continue with GitHub
          </button>

          <p className="text-center mt-8 text-sm font-medium">
            New here? <Link to="/register" className="text-primary font-bold hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;