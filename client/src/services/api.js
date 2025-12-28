const API_URL = 'http://localhost:5000/api';

export const getSermons = async () => {
  const response = await fetch(`${API_URL}/sermons`);
  return response.json();
};

export const getEvents = async () => {
  const response = await fetch(`${API_URL}/events`);
  return response.json();
};

export const submitPrayerRequest = async (data) => {
  const response = await fetch(`${API_URL}/prayers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const submitContactMessage = async (data) => {
  const response = await fetch(`${API_URL}/contacts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const loginUser = async (credentials) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  return response.json();
};
