import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './components/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import Home from './pages/Home';
import FindDonor from './pages/FindDonor';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ForgotPassword from './pages/ForgotPassword';
import BloodRequest from './pages/BloodRequest';
import Hospitals from './pages/Hospitals';
import BloodBank from './pages/BloodBank';
import Chat from './pages/Chat';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-container" style={{display: 'flex', flexDirection: 'column', minHeight: '100vh'}}>
          <Navbar />
          <main style={{flexGrow: 1}}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/find-donor" element={<ProtectedRoute><FindDonor /></ProtectedRoute>} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/request" element={<ProtectedRoute><BloodRequest /></ProtectedRoute>} />
              <Route path="/hospitals" element={<ProtectedRoute><Hospitals /></ProtectedRoute>} />
              <Route path="/blood-bank" element={<ProtectedRoute><BloodBank /></ProtectedRoute>} />
              <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
            </Routes>
          </main>
          <Footer />
          <ChatWidget />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
