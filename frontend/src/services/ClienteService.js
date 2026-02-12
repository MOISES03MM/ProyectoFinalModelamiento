// Ajusta la URL según tu controlador de Usuarios (ej: api/usuarios/register)
const API_URL = 'http://localhost:7040/api/usuarios';

export const registrarCliente = async (token, clienteData) => {
  const response = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(clienteData),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.mensaje || 'Error al registrar el cliente');
  return data;
};

// Asumiendo que tienes un método para listar usuarios con rol CLIENTE
export const obtenerClientes = async (token) => {
  const response = await fetch(`${API_URL}/clientes`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!response.ok) throw new Error('Error al obtener el listado de clientes');
  return await response.json();
};