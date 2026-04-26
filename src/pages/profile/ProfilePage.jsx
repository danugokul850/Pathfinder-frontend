import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  User, Save, ShieldCheck, ExternalLink,
  Briefcase, Globe, Code2, BookOpen,
  Flame, Trophy, GraduationCap, Edit3, Check, X
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import api from '../../services/api';
import toast from 'react-hot-toast';

const DOMAINS = [
  { value: 'software-engineering', label: 'Software Engineering' },
  { value: 'ai-ml', label: 'AI / Machine Learning' },
  { value: 'data-analytics', label: 'Data Analytics' },
];

const EXPERIENCE_LEVELS = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
];

const YEARS = [2024, 2025, 2026, 2027, 2028];

const BRANCHES = [
  'Computer Science Engineering',
  'Information Technology',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Civil Engineering',
  'Electrical Engineering',
  'Other',
];

const StatBadge = ({ icon, label, value, color }) => (
  <div className={`flex flex-col items-center justify-center p-4 rounded-2xl ${color} gap-1`}>
    <div className="text-2xl font-black">{value}</div>
    <div className="flex items-center gap-1 text-xs font-bold opacity-60">
      {icon} {label}
    </div>
  </div>
);

const ProfilePage = () => {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [editingSocials, setEditingSocials] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    college: { name: '', year: '', branch: '' },
    career: { domain: 'software-engineering', experience: 'beginner', path: '' },
    socials: { linkedin: '', github: '', portfolio: '' },
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        bio: user.bio || '',
        college: {
          name: user.college?.name || '',
          year: user.college?.year || '',
          branch: user.college?.branch || '',
        },
        career: {
          domain: user.career?.domain || 'software-engineering',
          experience: user.career?.experience || 'beginner',
          path: user.career?.path || '',
        },
        socials: {
          linkedin: user.socials?.linkedin || '',
          github: user.socials?.github || '',
          portfolio: user.socials?.portfolio || '',
        },
      });
    }
  }, [user]);

  const handleSave = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setLoading(true);
    try {
      const res = await api.put('/users/profile', formData);
      const updatedUser = res.data?.data?.user || res.data?.user;
      if (updatedUser && setUser) setUser(updatedUser);
      toast.success('Profile updated successfully!');
      setEditingSocials(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const openLink = (url) => {
    if (!url) return;
    const full = url.startsWith('http') ? url : `https://${url}`;
    window.open(full, '_blank', 'noopener,noreferrer');
  };

  const domainLabel = DOMAINS.find(d => d.value === formData.career.domain)?.label || 'Software Engineering';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto space-y-6 pb-20"
    >
      {/* Banner */}
      <div className="relative h-52 bg-gradient-to-r from-primary via-secondary to-accent rounded-3xl overflow-hidden shadow-xl">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_50%,white,transparent)]" />
        <div className="absolute inset-0 flex items-end p-6 gap-5">
          <div className="relative shrink-0">
            <div className="w-28 h-28 rounded-2xl ring-4 ring-white/30 shadow-2xl overflow-hidden bg-primary">
              <img
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=570df8&color=fff&size=256&bold=true`}
                alt="avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success rounded-full border-2 border-white flex items-center justify-center">
              <ShieldCheck size={14} className="text-white" />
            </div>
          </div>
          <div className="hidden md:block mb-1">
            <h1 className="text-3xl font-black text-white drop-shadow">{user?.name}</h1>
            <p className="text-white/70 font-semibold text-sm">{domainLabel} · {formData.college.name || 'Add your college'}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="badge badge-sm bg-white/20 text-white border-white/20 font-bold capitalize">
                {formData.career.experience}
              </span>
              {user?.isEmailVerified && (
                <span className="badge badge-sm bg-success/80 text-white border-none font-bold">
                  Verified
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatBadge icon={<Code2 size={12}/>} label="Problems" value={user?.stats?.totalProblems ?? 0} color="bg-blue-500/10" />
        <StatBadge icon={<BookOpen size={12}/>} label="Topics" value={user?.stats?.totalTopics ?? 0} color="bg-purple-500/10" />
        <StatBadge icon={<Flame size={12}/>} label="Streak" value={user?.stats?.streak ?? 0} color="bg-orange-500/10" />
        <StatBadge icon={<Trophy size={12}/>} label="Questions" value={user?.stats?.totalQuestions ?? 0} color="bg-green-500/10" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Form */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSave}>
            <div className="card bg-base-100 border border-base-300 shadow-sm overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-primary to-secondary" />
              <div className="card-body p-6 space-y-6">
                <h3 className="font-black text-lg flex items-center gap-2 uppercase tracking-tight">
                  <User size={18} className="text-primary" /> Personal Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label text-xs font-black opacity-50 uppercase tracking-widest">Full Name</label>
                    <input
                      type="text"
                      className="input input-bordered focus:border-primary font-semibold"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-control">
                    <label className="label text-xs font-black opacity-50 uppercase tracking-widest">Email</label>
                    <input
                      type="email"
                      className="input input-bordered opacity-50 cursor-not-allowed"
                      value={user?.email || ''}
                      disabled
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label text-xs font-black opacity-50 uppercase tracking-widest">Short Bio</label>
                  <textarea
                    className="textarea textarea-bordered focus:border-primary font-medium h-20 resize-none"
                    placeholder="Tell us about yourself..."
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  />
                </div>

                {/* College */}
                <div>
                  <p className="text-xs font-black opacity-50 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <GraduationCap size={14} /> College Info
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="form-control md:col-span-2">
                      <label className="label text-xs font-bold opacity-40 uppercase">College Name</label>
                      <input
                        type="text"
                        className="input input-bordered input-sm focus:border-primary"
                        placeholder="e.g. SVSU, IIT Delhi"
                        value={formData.college.name}
                        onChange={(e) => setFormData({ ...formData, college: { ...formData.college, name: e.target.value } })}
                      />
                    </div>
                    <div className="form-control">
                      <label className="label text-xs font-bold opacity-40 uppercase">Grad Year</label>
                      <select
                        className="select select-bordered select-sm"
                        value={formData.college.year}
                        onChange={(e) => setFormData({ ...formData, college: { ...formData.college, year: e.target.value } })}
                      >
                        <option value="">Select</option>
                        {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                      </select>
                    </div>
                    <div className="form-control md:col-span-3">
                      <label className="label text-xs font-bold opacity-40 uppercase">Branch</label>
                      <select
                        className="select select-bordered select-sm"
                        value={formData.college.branch}
                        onChange={(e) => setFormData({ ...formData, college: { ...formData.college, branch: e.target.value } })}
                      >
                        <option value="">Select Branch</option>
                        {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Career */}
                <div>
                  <p className="text-xs font-black opacity-50 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Briefcase size={14} /> Career Goal
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="form-control">
                      <label className="label text-xs font-bold opacity-40 uppercase">Domain</label>
                      <select
                        className="select select-bordered select-sm"
                        value={formData.career.domain}
                        onChange={(e) => setFormData({ ...formData, career: { ...formData.career, domain: e.target.value } })}
                      >
                        {DOMAINS.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
                      </select>
                    </div>
                    <div className="form-control">
                      <label className="label text-xs font-bold opacity-40 uppercase">Experience Level</label>
                      <select
                        className="select select-bordered select-sm"
                        value={formData.career.experience}
                        onChange={(e) => setFormData({ ...formData, career: { ...formData.career, experience: e.target.value } })}
                      >
                        {EXPERIENCE_LEVELS.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button type="submit" disabled={loading} className="btn btn-primary gap-2 px-8">
                    {loading ? <span className="loading loading-spinner loading-sm" /> : <Save size={16} />}
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Right Column */}
        <div className="space-y-6">

          {/* Social Links */}
          <div className="card bg-base-100 border border-base-300 shadow-sm overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
            <div className="card-body p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-sm uppercase tracking-widest flex items-center gap-2">
                  <Globe size={15} className="text-primary" /> Social Links
                </h3>
                <button
                  onClick={() => setEditingSocials(!editingSocials)}
                  className="btn btn-ghost btn-xs gap-1"
                >
                  {editingSocials ? <X size={12} /> : <Edit3 size={12} />}
                  {editingSocials ? 'Cancel' : 'Edit'}
                </button>
              </div>

              <div className="space-y-3">
                {[
                  { key: 'linkedin', label: 'LinkedIn', color: 'text-blue-600', bg: 'bg-blue-500/10' },
                  { key: 'github', label: 'GitHub', color: 'text-gray-700', bg: 'bg-gray-500/10' },
                  { key: 'portfolio', label: 'Portfolio', color: 'text-green-600', bg: 'bg-green-500/10' },
                ].map(({ key, label, color, bg }) => (
                  <div key={key} className="flex items-center gap-3">
                    <div className={`w-9 h-9 ${bg} rounded-xl flex items-center justify-center shrink-0`}>
                      <Globe size={16} className={color} />
                    </div>
                    {editingSocials ? (
                      <input
                        type="text"
                        placeholder={`${label.toLowerCase()}.com/yourname`}
                        className="input input-bordered input-sm flex-1 text-xs"
                        value={formData.socials[key]}
                        onChange={(e) => setFormData({ ...formData, socials: { ...formData.socials, [key]: e.target.value } })}
                      />
                    ) : (
                      <button
                        onClick={() => openLink(formData.socials[key])}
                        disabled={!formData.socials[key]}
                        className={`flex-1 text-left text-sm font-medium opacity-70 hover:opacity-100 ${color} transition-all truncate disabled:cursor-not-allowed disabled:opacity-30`}
                      >
                        {formData.socials[key] || `Add ${label} URL`}
                      </button>
                    )}
                    {!editingSocials && formData.socials[key] && (
                      <button onClick={() => openLink(formData.socials[key])} className="btn btn-ghost btn-xs">
                        <ExternalLink size={12} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {editingSocials && (
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="btn btn-primary btn-sm btn-block mt-4 gap-2"
                >
                  <Check size={14} /> Save Links
                </button>
              )}
            </div>
          </div>

          {/* Badges */}
          <div className="card bg-base-100 border border-base-300 shadow-sm p-6">
            <h3 className="font-black text-sm uppercase tracking-widest mb-4 opacity-60 flex items-center gap-2">
              <Trophy size={14} /> Badges
            </h3>
            <div className="grid grid-cols-4 gap-3">
              {[
                { emoji: '🔥', tip: '7 day streak' },
                { emoji: '💻', tip: 'First Problem Solved' },
                { emoji: '🏆', tip: 'Top 10% this week' },
                { emoji: '⚡', tip: 'Speed Coder' },
                { emoji: '🎯', tip: 'Consistent Learner' },
                { emoji: '🚀', tip: 'Roadmap Started' },
              ].map((badge, i) => (
                <div key={i} className="tooltip tooltip-top" data-tip={badge.tip}>
                  <div className="w-full aspect-square bg-base-200 rounded-xl flex items-center justify-center hover:scale-110 transition-all cursor-pointer text-xl">
                    {badge.emoji}
                  </div>
                </div>
              ))}
              <div className="w-full aspect-square bg-base-200/50 rounded-xl border-2 border-dashed border-base-300 flex items-center justify-center">
                <span className="text-xs font-bold opacity-30">+3</span>
              </div>
            </div>
          </div>

          {/* Account Info */}
          <div className="card bg-base-100 border border-base-300 shadow-sm p-6">
            <h3 className="font-black text-sm uppercase tracking-widest mb-4 opacity-60 flex items-center gap-2">
              <ShieldCheck size={14} /> Account
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="opacity-50 font-medium">Email Verified</span>
                <span className={`badge badge-sm font-bold ${user?.isEmailVerified ? 'badge-success' : 'badge-warning'}`}>
                  {user?.isEmailVerified ? 'Verified' : 'Pending'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="opacity-50 font-medium">Member Since</span>
                <span className="font-bold text-xs">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="opacity-50 font-medium">Role</span>
                <span className="badge badge-sm badge-neutral font-bold capitalize">{user?.role || 'Student'}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
};

export default ProfilePage;