import { api } from '../../data/api.js';

export const isAdmin = () =>
  Boolean(
    JSON.parse(localStorage.getItem('user') || 'null')?.admin && localStorage.getItem('token'),
  );

// returns 'admin', 'buyer' or 'wrong'. A name means sign up.
export async function login(email, password, name) {
  try {
    const path = name === undefined ? '/auth/login' : '/auth/register';
    const { token, user } = await api(path, 'POST', { email, password, name });
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    return user.admin ? 'admin' : 'buyer';
  } catch {
    return 'wrong';
  }
}
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export async function googleLogin(credential) {
  const { token, user } = await api('/auth/google', 'POST', { credential });
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
  return user.admin ? '/admin' : '/';
}
