import { useState, useEffect } from 'react';
import { useAuth } from '../Context/AuthContext';
import { obtenerBartenders, crearBartender } from '../services/BartenderService';
import BartenderCard from '../componets/BartenderCard';

const AgregarBartender = () => {
  const { token } = useAuth();
  const [bartenders, setBartenders] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Estado inicial alineado con BartenderCreacionDto
  const [formData, setFormData] = useState({
    Nombre: '',
    Cedula: '',
    PrecioPorHora: 0,
    NombreArtistico: '',
    TipoCoptel: [] // Inicializado como lista vacía para el Guid
  });

  useEffect(() => {
    if (token) cargarData();
  }, [token]);

  const cargarData = async () => {
    try {
      const data = await obtenerBartenders(token);
      setBartenders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await crearBartender(token, formData);
      alert("Bartender registrado correctamente");
      setIsModalOpen(false);
      setFormData({ Nombre: '', Cedula: '', PrecioPorHora: 0, NombreArtistico: '', TipoCoptel: [] });
      cargarData();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="flex-1 p-10 bg-[#0a0a0b] min-h-screen text-white relative">
      <header className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-serif font-medium mb-2 text-[#f59e0b]">Gestión de Bartenders</h1>
          <p className="text-gray-400">Administra los profesionales de barra para tus eventos</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#f1a33c] hover:bg-[#e0922b] text-black font-bold px-6 py-3 rounded-xl transition-all shadow-lg flex items-center gap-2"
        >
          <span className="text-xl">+</span> Agregar Bartender
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p className="text-gray-400 animate-pulse">Cargando...</p>
        ) : bartenders.length > 0 ? (
          bartenders.map(b => <BartenderCard key={b.id || b.cedula} bartender={b} />)
        ) : (
          <div className="col-span-full text-center py-20 text-gray-600 border border-dashed border-gray-800 rounded-2xl">
            No hay bartenders registrados.
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#161b26] w-full max-w-lg p-8 rounded-2xl shadow-2xl border border-gray-800 relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white text-2xl">×</button>

            <h2 className="text-2xl font-serif mb-6 border-b border-gray-800 pb-4 text-[#f1a33c]">Nuevo Bartender</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Nombre Completo</label>
                <input required className="w-full bg-[#1e222d] border border-gray-700 rounded-lg p-3 text-white outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
                  onChange={e => setFormData({...formData, Nombre: e.target.value})} value={formData.Nombre} />
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-1">Nombre Artístico</label>
                <input className="w-full bg-[#1e222d] border border-gray-700 rounded-lg p-3 text-white outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
                  onChange={e => setFormData({...formData, NombreArtistico: e.target.value})} value={formData.NombreArtistico} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Cédula</label>
                  <input required className="w-full bg-[#1e222d] border border-gray-700 rounded-lg p-3 text-white outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
                    onChange={e => setFormData({...formData, Cedula: e.target.value})} value={formData.Cedula} />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Precio por Hora</label>
                  <input type="number" required className="w-full bg-[#1e222d] border border-gray-700 rounded-lg p-3 text-white outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
                    onChange={e => setFormData({...formData, PrecioPorHora: parseFloat(e.target.value)})} value={formData.PrecioPorHora} />
                </div>
              </div>

              <button className="w-full bg-[#f1a33c] hover:bg-[#e0922b] text-black font-bold py-3.5 rounded-lg transition-all mt-6 shadow-lg shadow-[#f1a33c]/20">
                Guardar Bartender
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgregarBartender;