import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import Button from '../../components/common/Button';
import toast from 'react-hot-toast';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, call authService.forgotPassword(email)
    setSent(true);
    toast.success("Recovery instructions sent!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4 auth-bg">
      <div className="card w-full max-w-md bg-base-100 shadow-2xl border border-base-300">
        <div className="card-body p-8">
          <Link to="/login" className="btn btn-ghost btn-sm w-fit gap-2 mb-6 opacity-60 hover:opacity-100 p-0">
            <ArrowLeft size={16}/> Back to Login
          </Link>
          
          <h2 className="text-2xl font-black mb-2">Recover Password</h2>
          
          {sent ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-4">
                <Send size={24} />
              </div>
              <p className="font-medium">Check your inbox!</p>
              <p className="text-sm opacity-60 mt-2">We sent a reset link to <strong>{email}</strong>.</p>
            </div>
          ) : (
            <>
              <p className="text-sm opacity-60 mb-8 font-medium">Enter your email and we'll send you a link to reset your password.</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="form-control">
                  <label className="label font-bold text-xs uppercase opacity-60">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 opacity-40" size={18} />
                    <input 
                      type="email" placeholder="student@university.edu" 
                      className="input input-bordered w-full pl-10 focus:border-primary"
                      value={email} onChange={(e) => setEmail(e.target.value)} required
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full h-12 mt-4">Send Reset Link</Button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;