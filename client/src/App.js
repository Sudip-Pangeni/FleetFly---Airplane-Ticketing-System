import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Track from './pages/Tracking';
import Booking from './pages/Booking';
import Admin from './pages/Admin';
import Login from './pages/Login';
import { loadFlights, saveFlights, loadTickets, saveTickets } from './utils/dataManager';

function App() {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Initialize sample data if none exists
  useEffect(() => {
    const flights = loadFlights();
    if (flights.length === 0) {
      // Add some sample flights
      const sampleFlights = [
        {
          id: 1,
          from: 'Kathmandu',
          to: 'Pokhara',
          departure: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow
          arrival: new Date(Date.now() + 25 * 60 * 60 * 1000).toISOString(), // Tomorrow + 1 hour
          seats: 120,
          price: 150,
          flightNumber: 'FF1001'
        },
        {
          id: 2,
          from: 'Kathmandu',
          to: 'Butwal',
          departure: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(), // Day after tomorrow
          arrival: new Date(Date.now() + 49 * 60 * 60 * 1000).toISOString(), // Day after tomorrow + 1 hour
          seats: 100,
          price: 120,
          flightNumber: 'FF1002'
        }
      ];
      saveFlights(sampleFlights);
    }

    const tickets = loadTickets();
    if (tickets.length === 0) {
      saveTickets([]);
    }
  }, []);

  const handleLogin = (userData, admin = false) => {
    setUser(userData);
    setIsAdmin(admin);
    return <Navigate to="/" />;
  };

  const handleLogout = () => {
    setUser(null);
    setIsAdmin(false);
    return <Navigate to="/" />;
  };

  return (
    <Router>
      <div className="App flex flex-col min-h-screen">
        <Navbar user={user} isAdmin={isAdmin} onLogout={handleLogout} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tracking" element={<Track />} />
            <Route 
              path="/booking" 
              element={<Booking user={user} isAdmin={isAdmin} />} 
            />
            <Route 
              path="/admin" 
              element={
                isAdmin ? (
                  <Admin />
                ) : (
                  <div className="container mx-auto px-4 py-8 text-center">
                    <h2 className="text-2xl font-bold text-red-600">Access Denied</h2>
                    <p className="mt-4">You need administrator privileges to access this page.</p>
                  </div>
                )
              } 
            />
            <Route 
              path="/login" 
              element={<Login onLogin={handleLogin} />} 
            />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;