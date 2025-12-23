import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from '@/context/AppContext';
import Layout from '@/components/layout/Layout';
import Onboarding from '@/pages/Onboarding';
import Home from '@/pages/Home';
import PropertyDetails from '@/pages/PropertyDetails';
import Search from '@/pages/Search';
import Filters from '@/pages/Filters';
import Favorites from '@/pages/Favorites';
import Profile from '@/pages/Profile';
import '@/styles/global.css';

function AppRoutes() {
  const { hasSeenOnboarding } = useApp();

  return (
    <Routes>
      <Route
        path="/onboarding"
        element={
          hasSeenOnboarding ? <Navigate to="/" replace /> : <Onboarding />
        }
      />
      <Route
        path="/"
        element={
          !hasSeenOnboarding ? <Navigate to="/onboarding" replace /> : <Home />
        }
      />
      <Route path="/property/:id" element={<PropertyDetails />} />
      <Route path="/search" element={<Search />} />
      <Route path="/filters" element={<Filters />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Layout>
          <AppRoutes />
        </Layout>
      </AppProvider>
    </BrowserRouter>
  );
}
