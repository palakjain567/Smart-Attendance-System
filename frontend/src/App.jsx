import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import GenerateQR from './pages/GenerateQR';
import ScanAttendance from './pages/ScanAttendance';
import Records from './pages/Records';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/generate-qr" element={<GenerateQR />} />
        <Route path="/scan" element={<ScanAttendance />} />
        <Route path="/records" element={<Records />} />
      </Routes>
    </Router>
  );
}

export default App;