import api from './api';

export const getUserProgress = () => api.get('/progress');
export const updateSkillStatus = (skillId, statusData) => 
  api.put(`/progress/skill/${skillId}`, statusData);