import { createContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';

export const ProgressContext = createContext();

export const ProgressProvider = ({ children }) => {
  const { user } = useAuth();
  const [userProgress, setUserProgress] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchProgress = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await api.get('/progress');
      setUserProgress(res.data);
    } catch (err) {
      console.error("Failed to fetch progress", err);
    } finally {
      setLoading(false);
    }
  };

  // Update progress for a specific skill
  const updateSkillProgress = async (skillId, status) => {
    try {
      await api.put(`/progress/skill/${skillId}`, { status });
      await fetchProgress(); // Refresh global progress
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  useEffect(() => {
    fetchProgress();
  }, [user]);

  return (
    <ProgressContext.Provider value={{ userProgress, updateSkillProgress, loading, refreshProgress: fetchProgress }}>
      {children}
    </ProgressContext.Provider>
  );
};