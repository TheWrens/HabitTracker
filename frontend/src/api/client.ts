// frontend/src/api/client.ts
import axios from 'axios';

/**
 * Global declaration to resolve TypeScript errors for 'process.env'
 * in browser environments without requiring Node.js type definitions.
 */
declare const process: {
  env: {
    REACT_APP_API_URL?: string;
    [key: string]: string | undefined;
  };
};

/**
 * Centrally configured Axios instance for HTTP communication with the backend API.
 * Establishes base URLs, universal request timeouts, and content negotiation headers.
 */
export const apiClient = axios.create({
  baseURL: (window as any).process?.env?.REACT_APP_API_URL || 'http://localhost:8000/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

/**
 * Global response interceptor to safely normalize backend error shapes.
 * Prevents raw network exceptions from causing unhandled runtime errors upstream.
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const fallbackError = {
      message: 'An unexpected network or server error occurred.',
      status: error.response?.status || 500,
      data: error.response?.data || null,
    };

    if (error.response) {
      fallbackError.message = error.response.data?.detail || fallbackError.message;
    } else if (error.request) {
      fallbackError.message = 'No response received from the API server. Please check your connection.';
    }

    return Promise.reject(fallbackError);
  }
);