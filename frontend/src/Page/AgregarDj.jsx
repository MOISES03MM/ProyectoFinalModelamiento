import { useState, useEffect } from 'react';
import { useAuth } from '../Context/AuthContext';
import { obtenerDjs, crearDj } from '../services/DjService';
import DjCard from '../componets/DjCard';

const AgregarDj = () => {
  const { token } = useAuth();
  const [djs, setDjs] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    Nombre: '',
    Cedula: '',
    NombreArtistico: '',
    PrecioPorHora: 0,
    GenerosId: [] // Lista de Guids
  });

  useEffect(() => {
    if (token) cargarDjs();
  }, [token]);

  const cargarDjs = async () => {
    try {
      const data = await obtenerDjs(token);
      setDjs(data);
    } catch (err) {
      console.error("Error al cargar DJs:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await crearDj(token, formData);
      alert("DJ registrado exitosamente");
      setIsModalOpen(false);
      setFormData({ Nombre: '', Cedula: '', NombreArtistico: '', PrecioPorHora: 0, GenerosId: [] });
      cargarDjs();
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="flex-1 p-10 bg-[#0a0a0b] min-h-screen text-white relative">
      <header className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-serif font-medium mb-2 text-[#f59e0b]">Gestión de DJs</h1>
          <p className="text-gray-400">Configura los artistas musicales disponibles para tus eventos</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#f1a33c] hover:bg-[#e0922b] text-black font-bold px-6 py-3 rounded-xl transition-all shadow-lg flex items-center gap-2"
        >
          <span className="text-xl font-bold">+</span> Agregar DJ
        </button>
      </header>

      {/* Grid de DJs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p className="text-gray-500 animate-pulse">Cargando talentos...</p>
        ) : djs.length > 0 ? (
          djs.map(dj => <DjCard key={dj.id || dj.cedula} dj={dj} />)
        ) : (
          <div className="col-span-full text-center py-20 text-gray-600 border border-dashed border-gray-800 rounded-2xl">
            No hay DJs registrados en la base de datos.
          </div>
        )}
      </div>

      {/* Modal Emergente */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#161b26] w-full max-w-lg p-8 rounded-2xl shadow-2xl border border-gray-800 relative animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setIsModalOpen(false)} 
              className="absolute top-4 right-4 text-gray-500 hover:text-white text-2xl"
            >
              ×
            </button>

            <h2 className="text-2xl font-serif mb-6 border-b border-gray-800 pb-4 text-[#f1a33c]">Nuevo Artista DJ</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Nombre Real</label>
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
                  <input type="number" step="0.01" required className="w-full bg-[#1e222d] border border-gray-700 rounded-lg p-3 text-white outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
                    onChange={e => setFormData({...formData, PrecioPorHora: parseFloat(e.target.value)})} value={formData.PrecioPorHora} />
                </div>
              </div>

              <button className="w-full bg-[#f1a33c] hover:bg-[#e0922b] text-black font-bold py-3.5 rounded-lg transition-all mt-6 shadow-lg shadow-[#f1a33c]/20">
                Registrar DJ
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgregarDj;