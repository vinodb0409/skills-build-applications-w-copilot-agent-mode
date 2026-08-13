/**
 * API Configuration for Octofit Tracker
 * 
 * Environment Variables Required:
 * - VITE_CODESPACE_NAME: GitHub Codespaces name (e.g., for https://{name}-8000.app.github.dev)
 * 
 * If VITE_CODESPACE_NAME is not set, defaults to localhost:8000
 * Define this in .env.local:
 *   VITE_CODESPACE_NAME=your-codespace-name
 */

const getApiBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME;
  
  if (codespaceName && codespaceName.trim()) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }
  
  // Fallback to localhost for local development
  return 'http://localhost:8000';
};

export const apiBaseUrl = getApiBaseUrl();

/**
 * Fetch data from API with error handling
 */
export const fetchApi = async (endpoint) => {
  try {
    const url = `${apiBaseUrl}${endpoint}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Failed to fetch ${endpoint}:`, error);
    throw error;
  }
};

/**
 * Extract items from paginated or array responses
 */
export const getItems = (response) => {
  // Handle paginated response: { data: [...], count: N }
  if (response.data && Array.isArray(response.data)) {
    return response.data;
  }
  
  // Handle direct array response
  if (Array.isArray(response)) {
    return response;
  }
  
  console.warn('Unexpected response format:', response);
  return [];
};

export default apiBaseUrl;
