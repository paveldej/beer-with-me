// src/Api.js
import axios from 'axios'

export const Api = axios.create({
  baseURL: import.meta.env.VITE_API_ENDPOINT || 'http://localhost:3000/api/v1.0',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
})

Api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.log('Session expired or user is not logged in')
    }
    return Promise.reject(error)
  }
)
export default Api
