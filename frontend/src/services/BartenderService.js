const API_URL = 'http://localhost:7040/api/bartender';

export const obtenerBartenders = async (token) => {
  const response = await fetch(API_URL, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!response.ok) throw new Error('Error al obtener bartenders');
  return await response.json();
};

export const crearBartender = async (token, bartenderData) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(bartenderData),
  });
  
  const data = await response.json();
  if (!response.ok) throw new Error(data.mensaje || 'Error al crear el bartender');
  return data;
};