const API_URL = 'http://localhost:7040/api/usuarios';

export const loginUser = async (email, password) => {
  try {
    const response = await fetch(`http://localhost:7040/api/usuarios/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      // Enviamos el objeto tal cual lo espera tu DTO de C#
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Error en el inicio de sesión');
    }

    return await response.json();
  } catch (error) {
    console.error("Error en auth.service:", error);
    throw error;
  }
};

export const registerUser = async (userData) => {
  // userData contiene { nombre, apellido, email, password }
  const response = await fetch(`http://localhost:7040/api/usuarios/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  return response.json();
};