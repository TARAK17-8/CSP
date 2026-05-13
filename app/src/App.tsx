import { Routes, Route, Outlet } from 'react-router';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import SymptomChecker from '@/pages/SymptomChecker';
import Emergency from '@/pages/Emergency';
import MedicineScanner from '@/pages/MedicineScanner';
import VoiceAssistant from '@/pages/VoiceAssistant';
import HealthRecords from '@/pages/HealthRecords';
import FactCheck from '@/pages/FactCheck';
import Nearby from '@/pages/Nearby';
import Onboarding from '@/pages/Onboarding';
import { Login, Signup } from '@/pages/Auth';
import NotFound from '@/pages/NotFound';

function AppLayout() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Auth pages - no layout */}
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/signup" element={<Signup />} />
      <Route path="/onboarding" element={<Onboarding />} />

      {/* Main app with layout */}
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/symptom-checker" element={<SymptomChecker />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/medicine-scanner" element={<MedicineScanner />} />
        <Route path="/voice" element={<VoiceAssistant />} />
        <Route path="/health-records" element={<HealthRecords />} />
        <Route path="/fact-check" element={<FactCheck />} />
        <Route path="/nearby" element={<Nearby />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
