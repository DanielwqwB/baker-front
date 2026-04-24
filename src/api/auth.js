const BASE_URL = import.meta.env.VITE_API_URL;

const api = async (endpoint, options = {}) => {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
};

export const authApi = {
  login: (email, password) =>
    api('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),

  register: (payload) =>
    api('/api/auth/register', { method: 'POST', body: JSON.stringify(payload) }),

  forgotPassword: (email) =>
    api('/api/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) }),

  resetPassword: (token, new_password) =>
    api('/api/auth/reset-password', { method: 'POST', body: JSON.stringify({ token, new_password }) }),
};
