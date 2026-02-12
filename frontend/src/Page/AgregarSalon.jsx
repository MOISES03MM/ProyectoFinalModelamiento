import { useState, useEffect } from 'react';
import { useAuth } from '../Context/AuthContext';
import { obtenerSalones, crearSalon } from '../services/SalonService';
import SalonCard from '../componets/SalonCard';

const AgregarSalon = () => {
  const { token } = useAuth();
  const [salones, setSalones] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [nuevoSalon, setNuevoSalon] = useState({ Nombre: '', Capacidad: 0, PrecioPorHora: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarSalones();
  }, []);

  const cargarSalones = async () => {
    try {
      const data = await obtenerSalones(token);
      setSalones(data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await crearSalon(token, nuevoSalon);
      alert("Salón creado con éxito");
      setNuevoSalon({ Nombre: '', Capacidad: 0, PrecioPorHora: 0 });
      setIsModalOpen(false); // Cerramos el modal tras guardar
      cargarSalones();
    } catch (err) { alert("Error: " + err.message); }
  };

  return (
    <div className="flex-1 p-10 bg-[#0a0a0b] min-h-screen text-white relative">
      <header className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-serif font-medium mb-2">Salones Disponibles</h1>
          <p className="text-gray-400">Gestiona los espacios para tus eventos</p>
        </div>
        {/* BOTÓN PARA ABRIR MODAL */}
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#f1a33c] hover:bg-[#e0922b] text-black font-bold px-6 py-3 rounded-xl transition-all shadow-lg flex items-center gap-2"
        >
          <span className="text-xl">+</span> Agregar Salón
        </button>
      </header>

      {/* LISTADO DE TARJETAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? <p>Cargando salones...</p> : 
          salones.length > 0 ? salones.map(s => <SalonCard key={s.id} salon={s} />) : 
          <div className="col-span-full text-center py-20 text-gray-600 border border-dashed border-gray-800 rounded-2xl">
            No hay salones creados aún.
          </div>
        }
      </div>

      {/* VENTANA EMERGENTE (MODAL) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#161b26] w-full max-w-lg p-8 rounded-2xl shadow-2xl border border-gray-800 relative animate-in fade-in zoom-in duration-200">
            {/* Botón Cerrar */}
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-white text-2xl"
            >
              ×
            </button>

            <h2 className="text-2xl font-serif mb-6 border-b border-gray-800 pb-4">Agregar Nuevo Salón</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Nombre del Salón</label>
                <input 
                  required
                  className="w-full bg-[#1e222d] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
                  onChange={e => setNuevoSalon({...nuevoSalon, Nombre: e.target.value})}
                  value={nuevoSalon.Nombre}
                  placeholder="Ej: Salón Imperial"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Capacidad</label>
                  <input 
                    type="number" required
                    className="w-full bg-[#1e222d] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
                    onChange={e => setNuevoSalon({...nuevoSalon, Capacidad: parseInt(e.target.value)})}
                    value={nuevoSalon.Capacidad}
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Precio por Hora</label>
                  <input 
                    type="number" required
                    className="w-full bg-[#1e222d] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#f59e0b]/50"
                    onChange={e => setNuevoSalon({...nuevoSalon, PrecioPorHora: parseFloat(e.target.value)})}
                    value={nuevoSalon.PrecioPorHora}
                  />
                </div>
              </div>
              <button className="w-full bg-[#f1a33c] hover:bg-[#e0922b] text-black font-bold py-3.5 rounded-lg transition-all mt-4 shadow-lg shadow-[#f1a33c]/20">
                Guardar Salón
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgregarSalon;