
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from 'react';

// Import Pages
import Home from "@/pages/Home";
import Patients from "@/pages/Patients";
import Subscription from "@/pages/Subscription";
import Progress from "@/pages/Progress";
import Messages from "@/pages/Messages";

// Therapist Pages
import Overview from "@/pages/therapist/Overview";
import Analytics from "@/pages/therapist/Analytics";
import TherapistPatients from "@/pages/therapist/Patients";
import Schedule from "@/pages/therapist/Schedule";
import TherapistSubscription from "@/pages/therapist/Subscription";
import Message from "@/pages/therapist/Message";
import VideoLibrary from "@/pages/therapist/VideoLibrary";
import Billing from "@/pages/therapist/Billing";

// Auth Components
import { SignInForm } from '@/components/auth/SignInForm';
import { SignUpForm } from '@/components/auth/SignUpForm';

import SidebarLogo from './assets/images/Sidebar Logo.png'; // Import Sidebar Logo

export default function App() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [userRole, setUserRole] = useState<'patient' | 'therapist' | null>(null);
  const [isRegisterPage, setIsRegisterPage] = useState(false);  // New state for the register page

  // Detect if the current page is the register page (or when SignUpForm is shown)
  useEffect(() => {
    setIsRegisterPage(isSignUp);  // Set to true if the register page is active
  }, [isSignUp]);

  // Redirect if user is signed in
  if (userRole === 'patient') {
    return (
      <Router>
        <Routes>
          {/* Patient side routes */}
          <Route path="/home" element={<Home />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/subscription" element={<Subscription />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/messages" element={<Messages />} />

          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </Router>
    );
  }

  if (userRole === 'therapist') {
    return (
      <Router>
        <Routes>
          {/* Therapist side routes */}
          <Route path="/therapist" element={<Navigate to="/therapist/overview" replace />} />
          <Route path="/therapist/overview" element={<Overview />} />
          <Route path="/therapist/analytics" element={<Analytics />} />
          <Route path="/therapist/patients" element={<TherapistPatients />} />
          <Route path="/therapist/schedule" element={<Schedule />} />
          <Route path="/therapist/subscription" element={<TherapistSubscription />} />
          <Route path="/therapist/message" element={<Message />} />
          <Route path="/therapist/video-library" element={<VideoLibrary />} />
          <Route path="/therapist/billing" element={<Billing />} />

          <Route path="*" element={<Navigate to="/therapist/overview" replace />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div 
            className="min-h-screen relative overflow-hidden"
            style={{ backgroundColor: '#E7FF6E' }}
          >
            {/* Sidebar Logo - positioned at top-left, animated to top-right on register page */}
            <div
              className={`absolute transition-all duration-500 ease-in-out ${
                isRegisterPage ? 'top-24 right-80' : 'top-24 left-20'
              } z-10`}
            >
              <img 
                src={SidebarLogo}  // Correct path to Sidebar logo
                alt="Sidebar Logo"
                className="w-auto h-20"
              />
            </div>

            {/* Branding Content */}
            <div 
              className={`absolute top-0 h-full w-1/2 hidden md:flex flex-col justify-center items-center pt-16 transition-all duration-2000 ease-in-out ${
                isSignUp ? 'right-0' : 'left-0'
              }`}
              style={{ backgroundColor: '#E7FF6E' }}
            >
              {/* Empowering Text */}
              <div className="max-w-md text-center">
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight mb-4">
                  <span className="text-6xl">"</span>Empowering Movement, Transforming Lives.<span className="text-6xl">"</span>
                </h1>
              </div>
            </div>

            {/* SignUp/SignIn Form */}
            <div 
              className={`absolute top-0 h-full w-full md:w-1/2 bg-white transition-all duration-2000 ease-in-out overflow-y-auto transform ${
                isSignUp 
                  ? 'md:left-0 md:rounded-tr-3xl translate-x-0' 
                  : 'md:right-0 md:rounded-tl-3xl translate-x-0'
              }`}
              style={{ 
                boxShadow: isSignUp 
                  ? '-15px 0 40px rgba(0,0,0,0.15)' 
                  : '15px 0 40px rgba(0,0,0,0.15)',
                zIndex: 10
              }}
            >
              <div className="min-h-full flex flex-col justify-center p-6 md:p-8 lg:p-12">
                {/* Mobile Logo */}
                <div className="md:hidden flex items-center mb-8 pt-4">
                  <img 
                    src={SidebarLogo}  // Mobile Sidebar logo
                    alt="Sidebar Logo"
                    className="w-12 h-12"
                  />
                </div>

                {/* Form */}
                <div className={`transition-all duration-800 ease-in-out ${
                  isSignUp ? 'opacity-100 translate-x-0' : 'opacity-100 translate-x-0'
                }`}>
                  {isSignUp ? (
                    <SignUpForm 
                      onToggleMode={() => setIsSignUp(false)} 
                      setUserRole={setUserRole}  // Pass the setUserRole function
                    />
                  ) : (
                    <SignInForm 
                      onToggleMode={() => setIsSignUp(true)} 
                      setUserRole={setUserRole}  // Pass the setUserRole function
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        } />

        {/* Optional: redirect unknown paths */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
