import { useState } from 'react';
import { Link } from 'react-router-dom';
import { loginUser } from "../services/Autenticacion";
import { useAuth } from "../Context/AuthContext"; // Importamos el hook del contexto

const Login = () => {
  const { login } = useAuth(); // Extraemos la función login del contexto
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [status, setStatus] = useState({ loading: false, error: null });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: null });

    try {
      const data = await loginUser(formData.email, formData.password);
      
      // data.token contiene el string del JWT que vimos antes
      if (data && data.token) {
        console.log('Login exitoso, guardando token...');
        console.log(data.token);
        login(data.token); // Esta función guarda en LocalStorage y te lleva a /salones
      }
    } catch (err) {
      setStatus({ loading: false, error: err.message });
    }
  };

  return (
    <div className="w-full max-w-[500px] p-8 text-white">
      <div className="mb-10 text-center">
        <div className="flex justify-center items-center gap-2 text-[#f59e0b] text-2xl font-bold mb-6">
          <span className="text-3xl">📅</span> 
          <span className="tracking-tight">BookingPro</span>
        </div>
        <h2 className="text-4xl font-serif font-medium mb-2">Iniciar Sesión</h2>
        <p className="text-gray-400 text-lg">Ingresa tus credenciales para continuar</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2 ml-1 text-gray-200">Correo electrónico</label>
          <input 
            name="email"
            type="email" 
            placeholder="tu@email.com"
            required
            className="w-full bg-[#1e222d] border-none rounded-lg p-3.5 text-gray-300 placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 ml-1 text-gray-200">Contraseña</label>
          <input 
            name="password"
            type="password" 
            placeholder="••••••••"
            required
            className="w-full bg-[#1e222d] border-none rounded-lg p-3.5 text-gray-300 placeholder:text-gray-600 outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
            onChange={handleChange}
          />
        </div>

        {status.error && (
          <p className="text-red-400 text-sm text-center bg-red-400/10 py-2 rounded">
            {status.error}
          </p>
        )}

        <button 
          disabled={status.loading}
          className="w-full bg-[#f1a33c] hover:bg-[#e0922b] text-[#0a0a0a] font-bold py-3.5 rounded-lg transition-all duration-200 text-lg shadow-lg mt-4 disabled:opacity-70"
        >
          {status.loading ? 'Cargando...' : 'Ingresar'}
        </button>
      </form>

      <div className="text-center mt-10">
        <p className="text-gray-400">
          ¿No tienes cuenta?{' '}
          <Link to="/registro" className="text-[#f1a33c] font-semibold hover:text-[#f59e0b] transition-colors">
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;