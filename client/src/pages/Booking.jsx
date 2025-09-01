import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TicketList from '../components/TicketList';
import FlightList from '../components/FlightList';
import ETicket from '../components/ETicket';
import { flightAPI, ticketAPI } from '../services/api';

const Booking = ({ user, isAdmin }) => {
  const [tickets, setTickets] = useState([]);
  const [flights, setFlights] = useState([]);
  const [availableFlights, setAvailableFlights] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [showETicket, setShowETicket] = useState(false);
  const [currentTicket, setCurrentTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('flights');
  const navigate = useNavigate();

  // Load flights and tickets from API
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [flightsData, ticketsData] = await Promise.all([
          flightAPI.getAvailable(),
          user ? ticketAPI.getByUser(user.email) : Promise.resolve([])
        ]);
        
        setFlights(flightsData);
        setAvailableFlights(flightsData);
        setTickets(ticketsData);
      } catch (err) {
        setError('Failed to load data. Please try again.');
        console.error('Error loading data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user]);

  const handleBookFlight = (flight) => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    setSelectedFlight(flight);
    setShowForm(true);
  };

  const handleFormSubmit = async (formData) => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      // Calculate final price based on class
      let finalPrice = selectedFlight.price;
      if (formData.class === 'business') {
        finalPrice += 50;
      } else if (formData.class === 'first') {
        finalPrice += 100;
      }

      const ticketData = {
        ...formData,
        flightId: selectedFlight._id,
        flightNumber: selectedFlight.flightNumber,
        price: finalPrice,
        email: user.email,
        departure: selectedFlight.departure,
        arrival: selectedFlight.arrival,
        to: selectedFlight.to,
        from: selectedFlight.from
      };

      const newTicket = await ticketAPI.create(ticketData);
      
      setTickets([...tickets, newTicket]);
      setShowForm(false);
      setSelectedFlight(null);
      setCurrentTicket(newTicket);
      setShowETicket(true);
    } catch (err) {
      setError('Failed to book flight. Please try again.');
      console.error('Error booking flight:', err);
    }
  };

  const handleCancelTicket = async (id) => {
    try {
      await ticketAPI.cancel(id);
      setTickets(tickets.filter(ticket => ticket._id !== id));
      alert('Booking cancelled successfully!');
    } catch (err) {
      setError('Failed to cancel booking. Please try again.');
      console.error('Error cancelling ticket:', err);
    }
  };

  const handleViewETicket = (ticket) => {
    setCurrentTicket(ticket);
    setShowETicket(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your flight information...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full mx-4">
          <div className="bg-red-100 border-l-4 border-red-500 p-4 rounded mb-6">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-red-700 font-medium">{error}</span>
            </div>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-md"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full mx-4 text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Please Login to Book Flights</h2>
          <p className="text-gray-600 mb-6">You need to be logged in to access the booking system.</p>
          <button 
            onClick={() => navigate('/login')}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-md"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-[80px] min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {isAdmin ? 'Flight Management' : 'Flight Booking'}
          </h1>
          <p className="text-gray-600">
            {isAdmin ? 'Manage all flight bookings' : 'Book your next adventure with us'}
          </p>
        </div>
        
        {isAdmin ? (
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            {tickets.length > 0 ? (
              <TicketList tickets={tickets} onCancel={handleCancelTicket} isAdmin={true} />
            ) : (
              <div className="text-center py-12">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <p className="text-gray-500 text-lg">No bookings yet.</p>
              </div>
            )}
          </div>
        ) : (
          <>
            {!showForm ? (
              <>
                {/* Tab Navigation */}
                <div className="bg-white rounded-2xl shadow-lg mb-8 overflow-hidden">
                  <div className="flex border-b">
                    <button
                      className={`py-4 px-6 font-medium text-lg flex-1 text-center ${activeTab === 'flights' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                      onClick={() => setActiveTab('flights')}
                    >
                      Available Flights
                    </button>
                    <button
                      className={`py-4 px-6 font-medium text-lg flex-1 text-center ${activeTab === 'bookings' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                      onClick={() => setActiveTab('bookings')}
                    >
                      Your Bookings
                    </button>
                  </div>
                  
                  <div className="p-6">
                    {activeTab === 'flights' ? (
                      <div>
                        <h2 className="text-2xl font-bold mb-6 text-gray-800">Available Flights</h2>
                        {availableFlights.length > 0 ? (
                          <>
                            <p className="text-sm text-gray-600 mb-6 bg-blue-50 p-3 rounded-lg">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline-block mr-1 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              Showing flights that depart at least 5 minutes from now
                            </p>
                            <FlightList flights={availableFlights} onBookFlight={handleBookFlight} />
                          </>
                        ) : (
                          <div className="text-center py-12">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                            </svg>
                            <h3 className="text-xl font-medium text-gray-700 mb-2">No flights available</h3>
                            <p className="text-gray-500">
                              Flights must depart at least 5 minutes from now to be available for booking.
                            </p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div>
                        <TicketList 
                          tickets={tickets} 
                          onCancel={handleCancelTicket} 
                          onViewETicket={handleViewETicket}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center mb-6">
                  <button
                    onClick={() => {
                      setShowForm(false);
                      setSelectedFlight(null);
                    }}
                    className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Flights
                  </button>
                  <h2 className="text-2xl font-bold text-gray-800 ml-4">Complete Your Booking</h2>
                </div>
                
                <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Flight Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Route</p>
                      <p className="font-medium">{selectedFlight.from} → {selectedFlight.to}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Flight Number</p>
                      <p className="font-medium">{selectedFlight.flightNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Departure</p>
                      <p className="font-medium">{new Date(selectedFlight.departure).toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Arrival</p>
                      <p className="font-medium">{new Date(selectedFlight.arrival).toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-blue-100">
                    <p className="text-sm text-gray-600">Base Price</p>
                    <p className="text-xl font-bold text-blue-600">${selectedFlight.price}</p>
                  </div>
                </div>
                
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = {
                    from: selectedFlight.from,
                    to: selectedFlight.to,
                    departureDate: new Date(selectedFlight.departure).toISOString().split('T')[0],
                    passengers: parseInt(e.target.passengers.value),
                    class: e.target.class.value,
                    price: selectedFlight.price
                  };
                  handleFormSubmit(formData);
                }} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Passengers</label>
                      <select
                        name="passengers"
                        defaultValue={1}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        required
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Class</label>
                      <select
                        name="class"
                        defaultValue="economy"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        required
                      >
                        <option value="economy">Economy</option>
                        <option value="business">Business (+$50)</option>
                        <option value="first">First Class (+$100)</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="pt-6 flex space-x-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowForm(false);
                        setSelectedFlight(null);
                      }}
                      className="flex-1 bg-gray-200 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-300 transition-all duration-200 font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-md font-medium"
                    >
                      Confirm Booking
                    </button>
                  </div>
                </form>
              </div>
            )}
          </>
        )}
      </div>

      {/* E-Ticket Modal */}
      {showETicket && (
        <ETicket 
          ticket={currentTicket} 
          onClose={() => {
            setShowETicket(false);
            setCurrentTicket(null);
          }} 
        />
      )}
    </div>
  );
};

export default Booking;