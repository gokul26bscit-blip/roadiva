import React, { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { TrafficRulesPage } from './pages/TrafficRulesPage';
import { TrafficSignalsPage } from './pages/TrafficSignalsPage';
import { TrafficSignsPage } from './pages/TrafficSignsPage';
import { RoadSafetyPage } from './pages/RoadSafetyPage';
import { DrivingLicencePage } from './pages/DrivingLicencePage';
import { DocumentsPage } from './pages/DocumentsPage';
import { SpeedParkingPage } from './pages/SpeedParkingPage';
import { PenaltiesPage } from './pages/PenaltiesPage';
import { AccidentsPage } from './pages/AccidentsPage';
import { MvActPage } from './pages/MvActPage';
import { QuickReferencePage } from './pages/QuickReferencePage';
import { FaqsPage } from './pages/FaqsPage';
import { QuizHubPage } from './pages/QuizHubPage';
import { QuizRunnerPage } from './pages/QuizRunnerPage';
import { QuizResultPage } from './pages/QuizResultPage';
import { ProfilePage } from './pages/ProfilePage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <AppProvider>
      <HashRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/traffic-rules" element={<TrafficRulesPage />} />
            <Route path="/signals" element={<TrafficSignalsPage />} />
            <Route path="/signs" element={<TrafficSignsPage />} />
            <Route path="/road-safety" element={<RoadSafetyPage />} />
            <Route path="/driving-licence" element={<DrivingLicencePage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="/speed-parking" element={<SpeedParkingPage />} />
            <Route path="/penalties" element={<PenaltiesPage />} />
            <Route path="/accidents" element={<AccidentsPage />} />
            <Route path="/mv-act" element={<MvActPage />} />
            <Route path="/reference" element={<QuickReferencePage />} />
            <Route path="/faqs" element={<FaqsPage />} />
            <Route path="/quiz" element={<QuizHubPage />} />
            <Route path="/quiz/result" element={<QuizResultPage />} />
            <Route path="/quiz/:quizId" element={<QuizRunnerPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AppProvider>
  );
}

export default App;

