
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import WellnessDisclaimer from './components/WellnessDisclaimer';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Resources from './pages/Resources';
import ResourceDetails from './pages/ResourceDetails';
import CarePlans from './pages/CarePlans';
import SupportRequests from './pages/SupportRequests';
import Bookings from './pages/Bookings';

import AdminDashboard from './pages/AdminDashboard';
import AdminResources from './pages/AdminResources';
import AdminSupportRequests from './pages/AdminSupportRequests';
import AdminBookings from './pages/AdminBookings';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:id" element={<ResourceDetails />} />

          {/* Protected user routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/care-plans" element={<CarePlans />} />
            <Route path="/support-requests" element={<SupportRequests />} />
            <Route path="/bookings" element={<Bookings />} />
          </Route>

          {/* Protected admin routes */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/resources" element={<AdminResources />} />
            <Route path="/admin/support-requests" element={<AdminSupportRequests />} />
            <Route path="/admin/bookings" element={<AdminBookings />} />
          </Route>
        </Routes>

        <WellnessDisclaimer />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;