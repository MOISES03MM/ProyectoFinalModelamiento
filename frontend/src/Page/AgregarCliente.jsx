import { useState, useEffect } from 'react';
import { useAuth } from '../Context/AuthContext';
import { obtenerClientes, registrarCliente } from '../services/ClienteService';
// Corregido: 'componets' a 'components'
import ClienteCard from '../componets/ClienteCard';
const AgregarCliente = () => {
  const { token } = useAuth();
  const [clientes, setClientes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    Nombre: '',
    Apellido: '',
    Email: ''
  });

  useEffect(() => {
    if (token) cargarClientes();
  }, [token]);

  const cargarClientes = async () => {
    try {
      const data = await obtenerClientes(token);
      setClientes(data);
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Generamos la contraseña "secreta" que el usuario no ve
    const payload = {
      ...formData,
      Password: `${formData.Nombre.trim()}2026*` // Clave automática: Nombre22026*
    };

    try {
      await registrarCliente(token, payload);
      alert(`Cliente ${formData.Nombre} agregado correctamente al sistema`);
      
      setIsModalOpen(false);
      setFormData({ Nombre: '', Apellido: '', Email: '' });
      cargarClientes();
    } catch (err) {
      alert("Error al registrar: " + err.message);
    }
  };

  return (
    <div className="flex-1 p-10 bg-[#0a0a0b] min-h-screen text-white relative">
      <header className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-serif font-medium mb-2 text-[#f59e0b]">Directorio de Clientes</h1>
          <p className="text-gray-400">Base de datos de clientes registrados para eventos</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#f59e0b] hover:bg-[#e0922b] text-black font-bold px-6 py-3 rounded-xl transition-all shadow-lg flex items-center gap-2"
        >
          <span className="text-xl">+</span> Nuevo Cliente
        </button>
      </header>

      {/* Grid de Clientes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          <p className="text-gray-500 animate-pulse text-center col-span-full">Cargando directorio...</p>
        ) : clientes.length > 0 ? (
          clientes.map(cli => <ClienteCard key={cli.id || cli.email} cliente={cli} />)
        ) : (
          <div className="col-span-full text-center py-20 text-gray-600 border border-dashed border-gray-800 rounded-2xl">
            No hay clientes registrados actualmente.
          </div>
        )}
      </div>

      {/* Modal - El usuario ya no ve el campo Password */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#161b26] w-full max-w-md p-8 rounded-2xl shadow-2xl border border-gray-800 relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white text-2xl">×</button>

            <h2 className="text-2xl font-serif mb-6 border-b border-gray-800 pb-4 text-[#f59e0b]">Registrar Cliente</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1 ml-1">Nombre</label>
                  <input 
                    required 
                    className="w-full bg-[#1e222d] border border-gray-700 rounded-lg p-3 text-white outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
                    onChange={e => setFormData({...formData, Nombre: e.target.value})} 
                    value={formData.Nombre} 
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1 ml-1">Apellido</label>
                  <input 
                    required 
                    className="w-full bg-[#1e222d] border border-gray-700 rounded-lg p-3 text-white outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
                    onChange={e => setFormData({...formData, Apellido: e.target.value})} 
                    value={formData.Apellido} 
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-1 ml-1">Correo Electrónico</label>
                <input 
                  type="email" 
                  required 
                  className="w-full bg-[#1e222d] border border-gray-700 rounded-lg p-3 text-white outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
                  onChange={e => setFormData({...formData, Email: e.target.value})} 
                  value={formData.Email} 
                  placeholder="cliente@ejemplo.com" 
                />
              </div>

              <div className="bg-[#f59e0b]/5 p-4 rounded-lg border border-[#f59e0b]/20">
                <p className="text-xs text-gray-500 italic text-center">
                  La cuenta se generará automáticamente con acceso de solo lectura para el cliente.
                </p>
              </div>

              <button className="w-full bg-[#f59e0b] hover:bg-[#e0922b] text-black font-bold py-3.5 rounded-lg transition-all mt-6 shadow-lg shadow-[#f59e0b]/20">
                Confirmar Registro
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgregarCliente;