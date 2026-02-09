
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DriveDetails from './pages/DriveDetails';
import RoundPage from './pages/RoundPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/drive/:companyId" element={<DriveDetails />} />
        <Route path="/round/:companyId/:roundId" element={<RoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
