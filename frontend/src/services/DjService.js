const API_URL = 'http://localhost:7040/api/djs';

export const obtenerDjs = async (token) => {
  const response = await fetch(API_URL, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!response.ok) throw new Error('Error al obtener el listado de DJs');
  return await response.json();
};

export const crearDj = async (token, djData) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(djData),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.mensaje || 'Error al registrar el DJ');
  return data;
};