// src/spi/Apis.js
import axios from 'axios';

const VITE_API_URL="http://localhost:3000";

const axiosClient = axios.create({
  baseURL:VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosClient;