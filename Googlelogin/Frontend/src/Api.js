import axios from 'axios';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const googleAuth = async (code) => {
  return await axios.post(`${BACKEND_URL}/auth/google`, { code });
};
