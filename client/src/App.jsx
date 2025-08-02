import { BrowserRouter as Router, Routes, Route, Navigate, createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import Register from './components/Register';
import Chat from './components/Chat';
import Nitro from './components/Nitro';
import Discover from './components/Discover';
import Safety from './components/Safety';
import Support from './components/Support';
import Blog from './components/Blog';
import Careers from './components/Careers';
import DownloadPage from './components/Download';
import Status from './components/Status';
import About from './components/About';
import Jobs from './components/Jobs';
import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  console.log('ProtectedRoute - user:', user);
  return user ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <AuthProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <div className="min-h-screen bg-chat-bg">
          <Routes>
            {/* Landing Page */}
            <Route path="/" element={<LandingPage />} />
            
            {/* Auth Pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Product Pages */}
            <Route path="/download" element={<DownloadPage />} />
            <Route path="/nitro" element={<Nitro />} />
            <Route path="/status" element={<Status />} />
            
            {/* Company Pages */}
            <Route path="/about" element={<About />} />
            <Route path="/jobs" element={<Jobs />} />
            
            {/* Resource Pages */}
            <Route path="/discover" element={<Discover />} />
            <Route path="/safety" element={<Safety />} />
            <Route path="/support" element={<Support />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/careers" element={<Careers />} />
            
            {/* Main Chat App */}
            <Route 
              path="/app" 
              element={
                <ProtectedRoute>
                  <Chat />
                </ProtectedRoute>
              } 
            />
          </Routes>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#1e293b',
                color: '#f1f5f9',
                border: '1px solid #334155',
              },
            }}
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App; 