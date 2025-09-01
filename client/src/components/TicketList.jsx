import React, { useState } from 'react';

const TicketList = ({ tickets, onCancel, onViewETicket, isAdmin = false }) => {
  const [cancellingId, setCancellingId] = useState(null);

  if (tickets.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <p className="text-gray-500 text-lg">No bookings found.</p>
      </div>
    );
  }

  // Function to format date for display
  const formatDateTime = (dateTimeStr) => {
    return new Date(dateTimeStr).toLocaleString();
  };

  const handleCancelClick = async (ticket) => {
    // Show confirmation dialog
    if (!window.confirm(`Are you sure you want to cancel your booking from ${ticket.from} to ${ticket.to}?`)) {
      return;
    }

    setCancellingId(ticket._id || ticket.id);
    
    try {
      // Call the onCancel function with the correct ID
      await onCancel(ticket._id || ticket.id);
    } catch (error) {
      console.error('Error cancelling booking:', error);
      alert('Failed to cancel booking. Please try again.');
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{isAdmin ? 'All Bookings' : 'Your Bookings'}</h2>
      
      {tickets.map(ticket => (
        <div key={ticket._id || ticket.id} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center mb-3">
                <h3 className="text-xl font-bold text-gray-800">{ticket.from} → {ticket.to}</h3>
                <span className={`ml-3 px-3 py-1 rounded-full text-xs font-medium ${
                  ticket.status === 'confirmed' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {ticket.status}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Departure</p>
                  <p className="font-medium text-gray-800">{formatDateTime(ticket.departure)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Arrival</p>
                  <p className="font-medium text-gray-800">{formatDateTime(ticket.arrival)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Passengers</p>
                  <p className="font-medium text-gray-800">{ticket.passengers}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Class</p>
                  <p className="font-medium text-gray-800 capitalize">{ticket.class}</p>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-600 font-medium">Flight Number</p>
                <p className="font-medium text-gray-800">{ticket.flightNumber}</p>
              </div>
              
              {isAdmin && ticket.bookedAt && (
                <div className="mt-3">
                  <p className="text-sm text-gray-600 font-medium">Booked at</p>
                  <p className="font-medium text-gray-800">{formatDateTime(ticket.bookedAt)}</p>
                </div>
              )}
              
              {isAdmin && ticket.email && (
                <div className="mt-3">
                  <p className="text-sm text-gray-600 font-medium">Email</p>
                  <p className="font-medium text-gray-800">{ticket.email}</p>
                </div>
              )}
            </div>
            
            <div className="text-right ml-6 flex flex-col items-end space-y-3">
              <p className="text-2xl font-bold text-blue-600">${ticket.price}</p>
              
              <div className="flex flex-col space-y-2">
                {!isAdmin && (
                  <>
                    <button
                      onClick={() => onViewETicket(ticket)}
                      className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center"
                      disabled={cancellingId === (ticket._id || ticket.id)}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      View E-Ticket
                    </button>
                    <button
                      onClick={() => handleCancelClick(ticket)}
                      disabled={cancellingId === (ticket._id || ticket.id)}
                      className="bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors text-sm font-medium flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {cancellingId === (ticket._id || ticket.id) ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Cancelling...
                        </>
                      ) : (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                          Cancel Booking
                        </>
                      )}
                    </button>
                  </>
                )}
                {isAdmin && (
                  <button
                    onClick={() => handleCancelClick(ticket)}
                    disabled={cancellingId === (ticket._id || ticket.id)}
                    className="bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors text-sm font-medium flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {cancellingId === (ticket._id || ticket.id) ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Deleting...
                      </>
                    ) : (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Delete Booking
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TicketList;