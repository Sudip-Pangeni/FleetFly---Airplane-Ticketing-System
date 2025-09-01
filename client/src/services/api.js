const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Generic API call function
const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
};

// Flight API calls
export const flightAPI = {
  getAll: () => apiCall('/flights'),
  getAvailable: () => apiCall('/flights/available'),
  getById: (id) => apiCall(`/flights/${id}`),
  create: (flightData) => apiCall('/flights', {
    method: 'POST',
    body: JSON.stringify(flightData),
  }),
  update: (id, flightData) => apiCall(`/flights/${id}`, {
    method: 'PUT',
    body: JSON.stringify(flightData),
  }),
  delete: (id) => apiCall(`/flights/${id}`, {
    method: 'DELETE',
  }),
};

// Ticket API calls
export const ticketAPI = {
  getAll: () => apiCall('/tickets'),
  getByUser: (email) => apiCall(`/tickets/user/${email}`),
  getById: (id) => apiCall(`/tickets/${id}`),
  create: (ticketData) => apiCall('/tickets', {
    method: 'POST',
    body: JSON.stringify(ticketData),
  }),
  cancel: (id) => apiCall(`/tickets/${id}/cancel`, {
    method: 'PUT',
  }),
  delete: (id) => apiCall(`/tickets/${id}`, {
    method: 'DELETE',
  }),
};