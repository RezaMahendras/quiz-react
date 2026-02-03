const KEY = 'quiz_app_session';

export const saveSession = (data) => localStorage.setItem(KEY, JSON.stringify(data));
export const getSession = () => JSON.parse(localStorage.getItem(KEY));
export const clearSession = () => localStorage.removeItem(KEY);

export const saveUser = (name) => localStorage.setItem('quiz_user', name);
export const getUser = () => localStorage.getItem('quiz_user');
export const removeUser = () => localStorage.removeItem('quiz_user');