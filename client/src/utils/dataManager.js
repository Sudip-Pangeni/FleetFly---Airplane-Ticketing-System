// Utility functions to manage flight and ticket data
export const loadFlights = () => {
  try {
    const flights = JSON.parse(localStorage.getItem('fleetfly-flights')) || [];
    return flights;
  } catch (error) {
    console.error('Error loading flights:', error);
    return [];
  }
};

export const saveFlights = (flights) => {
  try {
    localStorage.setItem('fleetfly-flights', JSON.stringify(flights));
    // Dispatch custom event to notify other components of data change
    window.dispatchEvent(new CustomEvent('fleetfly-flights-updated', { 
      detail: flights 
    }));
  } catch (error) {
    console.error('Error saving flights:', error);
  }
};

export const loadTickets = () => {
  try {
    const tickets = JSON.parse(localStorage.getItem('fleetfly-tickets')) || [];
    return tickets;
  } catch (error) {
    console.error('Error loading tickets:', error);
    return [];
  }
};

export const saveTickets = (tickets) => {
  try {
    localStorage.setItem('fleetfly-tickets', JSON.stringify(tickets));
    // Dispatch custom event to notify other components of data change
    window.dispatchEvent(new CustomEvent('fleetfly-tickets-updated', { 
      detail: tickets 
    }));
  } catch (error) {
    console.error('Error saving tickets:', error);
  }
};

// Subscribe to data changes
export const subscribeToFlights = (callback) => {
  const handler = (event) => {
    callback(event.detail);
  };
  window.addEventListener('fleetfly-flights-updated', handler);
  
  // Return unsubscribe function
  return () => {
    window.removeEventListener('fleetfly-flights-updated', handler);
  };
};

export const subscribeToTickets = (callback) => {
  const handler = (event) => {
    callback(event.detail);
  };
  window.addEventListener('fleetfly-tickets-updated', handler);
  
  // Return unsubscribe function
  return () => {
    window.removeEventListener('fleetfly-tickets-updated', handler);
  };
};