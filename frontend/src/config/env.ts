// frontend/src/config/env.ts

/**
 * Global declaration to resolve TypeScript errors for 'process.env'
 * matching the strategy established in the client configuration.
 */
declare const process: {
  env: {
    REACT_APP_API_URL?: string;
    NODE_ENV?: 'development' | 'production' | 'test';
    [key: string]: string | undefined;
  };
};

if (typeof window !== 'undefined' && !(window as any).process) {
  (window as any).process = { env: {} };
}

export const ENV = {
  // Gracefully handles both Vite's import.meta.env and traditional process.env
  API_URL: (import.meta.env?.VITE_API_URL) ||
           (typeof process !== 'undefined' && process.env?.REACT_APP_API_URL) ||
           'http://localhost:8000/api/v1',
  IS_PRODUCTION: import.meta.env?.PROD || (typeof process !== 'undefined' && process.env?.NODE_ENV === 'production'),
  IS_DEVELOPMENT: import.meta.env?.DEV || (typeof process !== 'undefined' && process.env?.NODE_ENV === 'development') || true,
};