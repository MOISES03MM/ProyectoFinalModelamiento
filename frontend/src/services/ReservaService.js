// services/reservaService.js
const API_URL = 'http://localhost:7040/api';

export const reservaService = {
  // Métodos para llenar los catálogos del formulario
  getSalones: async () => {
    const res = await fetch(`${API_URL}/salones`);
    return await res.json();
  },
  getDjs: async () => {
    const res = await fetch(`${API_URL}/djs`);
    return await res.json();
  },
  getBartenders: async () => {
    const res = await fetch(`${API_URL}/bartenders`);
    return await res.json();
  },
  getClientes: async () => {
    const res = await fetch(`${API_URL}/clientes`);
    return await res.json();
    },
  
  getReservas: async (token) => {
    const res = await fetch(`${API_URL}/reservas`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Error al obtener el listado de reservas');
    return await res.json();
  },

  // Envío del DTO al controlador de .NET
  crearReserva: async (dto, token) => {
        const response = await fetch('http://localhost:7040/api/reservas', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(dto)
        });

        if (!response.ok) {
            // Intentamos leer el mensaje de error que configuramos en el catch del controlador
            const errorData = await response.json();
            throw new Error(errorData.mensaje || "Error al crear la reserva");
        }

        return await response.json();
    }
};