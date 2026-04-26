// import { PATHS } from './routePaths';
// console.log('ALL PATHS:', PATHS);
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { PATHS } from './routerPaths';

// Layouts
import DashboardLayout from '../components/layout/DashboardLayout';

// Pages
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import DashboardPage from '../pages/dashboard/DashboardPage';
import RoadmapPage from '../pages/roadmap/RoadmapPage';
import PracticePage from '../pages/practice/PracticePage';
import ProblemsPage from '../pages/practice/ProblemsPage';
import InterviewQuestionsPage from '../pages/practice/InterviewQuestionsPage';
import ProgressPage from '../pages/progress/ProgressPage';
import ProfilePage from '../pages/profile/ProfilePage';
import AIAssistantPage from '../pages/ai/AIAssistantPage';
import MockInterviewPage from '../pages/ai/MockInterviewPage';

// Route Guards
import PrivateRoutes from './PrivateRoutes';
import AdminRoutes from './AdminRoutes';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path={PATHS.HOME} element={<HomePage />} />
      <Route path={PATHS.LOGIN} element={<LoginPage />} />
      <Route path={PATHS.REGISTER} element={<RegisterPage />} />

      {/* Protected Routes */}
      <Route element={<PrivateRoutes />}>
        <Route element={<DashboardLayout />}>
          <Route path={PATHS.DASHBOARD} element={<DashboardPage />} />
          <Route path={PATHS.ROADMAP} element={<RoadmapPage />} />

          {/* Practice */}
          <Route path={PATHS.PRACTICE} element={<PracticePage />} />
          <Route path="/dashboard/practice/problems" element={<ProblemsPage />} />
          <Route path="/dashboard/practice/interview-questions" element={<InterviewQuestionsPage />} />

          {/* AI */}
          <Route path={PATHS.AI_ASSISTANT} element={<AIAssistantPage />} />
          <Route path={PATHS.MOCK_INTERVIEW} element={<MockInterviewPage />} />

          <Route path={PATHS.ANALYTICS} element={<ProgressPage />} />
          <Route path={PATHS.PROFILE} element={<ProfilePage />} />
        </Route>
      </Route>

      {/* Admin */}
      <Route element={<AdminRoutes />}>
        <Route path={PATHS.ADMIN_PANEL} element={<div className="p-10 font-bold">Admin Console</div>} />
      </Route>

      {/* 404 — redirect to dashboard not home */}
      <Route path="*" element={<Navigate to={PATHS.DASHBOARD} replace />} />
    </Routes>
  );
};



export default AppRoutes;