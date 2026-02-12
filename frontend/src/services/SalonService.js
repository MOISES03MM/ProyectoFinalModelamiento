const API_URL = 'http://localhost:7040/api/salones';

export const crearSalon = async (token, salonData) => {
  // LOG PARA DEPURAR: Si aquí ves "Contrasena incorrecta", el problema es el Login
  console.log("Enviando Token:", token); 

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}` 
    },
    body: JSON.stringify(salonData),
  });

  if (!response.ok) {
    const errorBody = await response.json();
    console.error("Error del servidor:", errorBody);
    throw new Error(errorBody.message || 'Error al crear el salón');
  }
  return await response.json();
};

export const obtenerSalones = async (token) => {
  const response = await fetch(API_URL, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    },
  });

  if (!response.ok) {
    throw new Error('Error al obtener los salones');
  }
  return await response.json();
};