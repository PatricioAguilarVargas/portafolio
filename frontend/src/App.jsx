import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '@layouts/MainLayout';
import AdminLayout from '@layouts/AdminLayout';

// Public Pages
import Home from '@features/home/Home';
import ProjectDetails from '@features/projects/ProjectDetails';
import Privacy from '@features/legal/Privacy';
import Terms from '@features/legal/Terms';
import Login from '@features/auth/Login';
import CvVisualizer from '@features/cv/CvVisualizer';

// Admin Components
import Dashboard from '@features/admin/Dashboard';
import ProjectManager from '@features/admin/ProjectManager';
import TrajectoryManager from '@features/admin/TrajectoryManager';
import TechnologiesManager from '@features/admin/TechnologiesManager';
import CvManager from '@features/admin/CvManager';
import SettingsManager from '@features/admin/SettingsManager';
import SocialNetworkManager from '@features/admin/SocialNetworkManager';
import SocialProfileManager from '@features/admin/SocialProfileManager';
import ImageTypeManager from '@features/admin/ImageTypeManager';
import EducationManager from '@features/admin/EducationManager';
import CoursesManager from '@features/admin/CoursesManager';
import LanguagesManager from '@features/admin/LanguagesManager';

import ProtectedRoute from '@components/layout/ProtectedRoute';

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
        </Route>

        <Route path="/resume" element={<CvVisualizer />} />

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />

        {/* Admin Routes (Protected) */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/projects" element={<ProjectManager />} />
            <Route path="/admin/trajectory" element={<TrajectoryManager />} />
            <Route path="/admin/socials" element={<SocialProfileManager />} />
            <Route path="/admin/settings" element={<SettingsManager />} />
            <Route path="/admin/image-types" element={<ImageTypeManager />} />
            <Route path="/admin/social-networks" element={<SocialNetworkManager />} />
            <Route path="/admin/technologies" element={<TechnologiesManager />} />

            {/* New CV Managers */}
            <Route path="/admin/education" element={<EducationManager />} />
            <Route path="/admin/courses" element={<CoursesManager />} />
            <Route path="/admin/languages" element={<LanguagesManager />} />
            <Route path="/admin/cv" element={<CvManager />} />

            {/* Fallback for admin / routes */}
            <Route path="/admin/*" element={<div className="text-center py-20 text-slate-400 font-bold uppercase tracking-widest animate-pulse">Modulo en Construcción</div>} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
