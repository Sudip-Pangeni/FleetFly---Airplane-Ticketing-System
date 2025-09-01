import React from 'react';

const FlightList = ({ flights, onBookFlight }) => {
  if (flights.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md text-center">
        <p className="text-gray-500">No flights available.</p>
      </div>
    );
  }

  // Function to format date for display
  const formatDateTime = (dateTimeStr) => {
    return new Date(dateTimeStr).toLocaleString();
  };

  return (
    <div className="space-y-4">
      {flights.map(flight => (
        <div key={flight.id} className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="text-xl font-semibold">{flight.from} → {flight.to}</h3>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div>
                  <p className="text-sm text-gray-600">Departure</p>
                  <p className="font-medium">{formatDateTime(flight.departure)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Arrival</p>
                  <p className="font-medium">{formatDateTime(flight.arrival)}</p>
                </div>
              </div>
              <p className="mt-2 text-sm text-gray-600">Flight #: {flight.flightNumber}</p>
              <p className="mt-2 text-sm text-gray-600">Seats available: {flight.seats}</p>
            </div>
            
            <div className="text-right ml-4">
              <p className="text-2xl font-bold text-primary-600">${flight.price}</p>
              <button
                onClick={() => onBookFlight(flight)}
                className="mt-4 bg-primary-600 text-white py-2 px-6 rounded-md hover:bg-primary-700 transition-colors"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FlightList;