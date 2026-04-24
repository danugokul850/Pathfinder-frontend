import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  roadmaps: [],
  currentRoadmap: null,
  weekTopics: [],
  currentTopic: null,
  loading: false,
  error: null
};

const roadmapSlice = createSlice({
  name: 'roadmap',
  initialState,
  reducers: {
    setRoadmaps: (state, action) => {
      state.roadmaps = action.payload;
    },
    setCurrentRoadmap: (state, action) => {
      state.currentRoadmap = action.payload;
    },
    setWeekTopics: (state, action) => {
      state.weekTopics = action.payload;
    },
    setCurrentTopic: (state, action) => {
      state.currentTopic = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    }
  }
});

export const { setRoadmaps, setCurrentRoadmap, setWeekTopics, setCurrentTopic, setLoading, setError } = roadmapSlice.actions;
export default roadmapSlice.reducer;