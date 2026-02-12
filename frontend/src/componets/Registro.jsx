import { useState } from 'react';
import { Link } from 'react-router-dom';
import { registerUser } from "../services/Autenticacion";

const Registro = () => {
  const [formData, setFormData] = useState({ nombre: '', apellido: '', email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log(formData)
     const respuesta =  await registerUser(formData);
      alert("Cuenta creada con éxito");
      console.log(respuesta)
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="w-full max-w-[500px] p-8 text-white">
      {/* Header / Logo */}
      <div className="mb-10 text-center">
        <div className="flex justify-center items-center gap-2 text-[#f59e0b] text-2xl font-bold mb-6">
          <span className="text-3xl">📅</span> 
          <span className="tracking-tight">BookingPro</span>
        </div>
        <h2 className="text-4xl font-serif font-medium mb-2">Crear Cuenta</h2>
        <p className="text-gray-400 text-lg">Completa tus datos para registrarte</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Fila Nombre y Apellido */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-2 ml-1">Nombre</label>
            <input 
              name="nombre"
              type="text" 
              placeholder="Juan"
              className="w-full bg-[#1e222d] border-none rounded-lg p-3.5 text-gray-300 placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
              onChange={(e) => setFormData({...formData, nombre: e.target.value})}
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium mb-2 ml-1">Apellido</label>
            <input 
              name="apellido"
              type="text" 
              placeholder="Pérez"
              className="w-full bg-[#1e222d] border-none rounded-lg p-3.5 text-gray-300 placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
              onChange={(e) => setFormData({...formData, apellido: e.target.value})}
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-2 ml-1">Correo electrónico</label>
          <input 
            name="email"
            type="email" 
            placeholder="tu@email.com"
            className="w-full bg-[#1e222d] border-none rounded-lg p-3.5 text-gray-300 placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium mb-2 ml-1">Contraseña</label>
          <input 
            name="password"
            type="password" 
            placeholder="••••••••"
            className="w-full bg-[#1e222d] border-none rounded-lg p-3.5 text-gray-300 placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
        </div>

        {/* Botón Principal */}
        <button className="w-full bg-[#f1a33c] hover:bg-[#e0922b] text-[#0a0a0a] font-bold py-3.5 rounded-lg transition-all duration-200 text-lg shadow-lg mt-4">
          Crear Cuenta
        </button>
      </form>

      {/* Footer del Formulario */}
      <div className="text-center mt-10">
        <p className="text-gray-400">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="text-[#f1a33c] font-semibold hover:text-[#f59e0b] transition-colors">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Registro;