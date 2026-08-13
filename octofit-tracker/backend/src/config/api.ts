/**
 * Get the API base URL based on environment
 * - In Codespaces: https://{CODESPACE_NAME}-8000.app.github.dev
 * - Locally: http://localhost:8000
 */
export const getApiBaseUrl = (): string => {
  const codespaceName = process.env.CODESPACE_NAME;
  
  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }
  
  return 'http://localhost:8000';
};

/**
 * Get server listen address
 */
export const getServerAddress = (): { host: string; port: number } => {
  const port = Number(process.env.PORT ?? 8000);
  return { host: '0.0.0.0', port };
};
