import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import roadmapReducer from './slices/roadmapSlice';
import problemReducer from './slices/problemSlice';
import questionReducer from './slices/questionSlice';
import aiReducer from './slices/aiSlice';
import uiReducer from './slices/uiSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    roadmap: roadmapReducer,
    problem: problemReducer,
    question: questionReducer,
    ai: aiReducer,
    ui: uiReducer
  }
});

export default store;