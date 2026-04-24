import api from './api';

export const getRoadmapData = (path) => api.get(`/roadmap/${path}`);
export const getQuestionsBySkill = (skillId) => api.get(`/questions/skill/${skillId}`);
export const getDSAProblems = (params) => api.get('/problems', { params });