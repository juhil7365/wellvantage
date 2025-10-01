import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { SidebarProvider } from './contexts/SidebarContext';
import Login from './pages/Login';
import EmailLogin from './pages/EmailLogin';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import AdvertiseYourGym from './pages/AdvertiseYourGym';
import GymNotification from './pages/GymNotification';
import YogaZumbaSession from './pages/YogaZumbaSession';
import AttendanceGoalsRewards from './pages/AttendanceGoalsRewards';
import WellVantageSubscription from './pages/WellVantageSubscription';
import UnitPreferences from './pages/UnitPreferences';
import LeadManagement from './pages/LeadManagement';
import AddLead from './pages/AddLead';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <SidebarProvider>
        <Router>
          <div className="App">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/email-login" element={<EmailLogin />} />
            <Route path="/signup" element={<Signup />} />
            
            {/* Protected routes */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/advertise" 
              element={
                <ProtectedRoute>
                  <AdvertiseYourGym />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/notification" 
              element={
                <ProtectedRoute>
                  <GymNotification />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/yoga-zumba" 
              element={
                <ProtectedRoute>
                  <YogaZumbaSession />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/attendance-goals" 
              element={
                <ProtectedRoute>
                  <AttendanceGoalsRewards />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/subscription" 
              element={
                <ProtectedRoute>
                  <WellVantageSubscription />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/unit-preferences" 
              element={
                <ProtectedRoute>
                  <UnitPreferences />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/leads" 
              element={
                <ProtectedRoute>
                  <LeadManagement />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/add-lead" 
              element={
                <ProtectedRoute>
                  <AddLead />
                </ProtectedRoute>
              } 
            />
            
            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </div>
        </Router>
      </SidebarProvider>
    </Provider>
  );
}

export default App;
