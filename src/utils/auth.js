export function getAuthHeaders(extraHeaders = {}) {
  const token = localStorage.getItem('authToken');

  if (!token) {
    console.warn('⚠️ No hay token guardado en localStorage');
  }

  return {
    'Content-Type': 'application/json',
    'Authorization': token || '',
    ...extraHeaders
  };
}
