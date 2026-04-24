import api from './api';

/**
 * @param {string} message - User's query
 * @param {object} context - Optional context about current page/skill
 */
export const sendAIChat = (message, context = {}) => 
  api.post('/ai/chat', { message, context });

/**
 * @param {string} topic - e.g., "React Hooks"
 * @param {string} difficulty - "Easy", "Medium", "Hard"
 */
export const startMockInterview = (topic, difficulty) => 
  api.post('/ai/mock-interview', { topic, difficulty });