// Mock "database": browser localStorage only (no back end in this version).
const read = (k, d) => {
  try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; }
};
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };

// Test account for the demo: ali.khan@university.edu.pk / Password1
const DEMO_USER = { name: 'Ali Khan', email: 'ali.khan@university.edu.pk', password: 'Password1', role: 'Student' };

export const getUsers = () => [DEMO_USER, ...read('crm_users', [])];
export const addUser = (u) => write('crm_users', [...read('crm_users', []), u]);
export const findUser = (email) => getUsers().find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
export const isOnboarded = () => read('crm_onboarded', false);
export const setOnboarded = () => write('crm_onboarded', true);
export const saveProfile = (p) => write('crm_profile', p);
