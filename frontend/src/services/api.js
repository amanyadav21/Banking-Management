import axios from 'axios';

/**
 * Saari API calls ek hi jagah.
 * Interview tip:
 * - Laptop par backend ka address http://localhost:8081/api hai
 *   (8081 isliye kyunki is laptop par 8080 pehle se ek Tomcat service use karti hai).
 * - Vercel deploy ke baad ye .env file wale VITE_API_URL se aayega
 *   (Railway wala backend link). Code me kahin aur address nahi likha hai.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8081/api',
});

export const getDashboardStats = () => api.get('/dashboard/stats');
export const createAccount = (data) => api.post('/accounts', data);
export const getAllAccounts = () => api.get('/accounts');
export const getAccount = (accountNumber) => api.get(`/accounts/${accountNumber}`);
export const depositMoney = (data) => api.post('/accounts/deposit', data);
export const withdrawMoney = (data) => api.post('/accounts/withdraw', data);
export const transferMoney = (data) => api.post('/accounts/transfer', data);
export const getTransactionHistory = (accountNumber) =>
  api.get(`/accounts/${accountNumber}/transactions`);
export const deleteAccount = (accountNumber) => api.delete(`/accounts/${accountNumber}`);

/** Backend ka galti-wala message nikaalne ka helper */
export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  return error?.response?.data?.message || fallback;
}

export default api;
