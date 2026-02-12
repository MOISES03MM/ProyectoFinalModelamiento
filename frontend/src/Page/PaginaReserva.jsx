import React, { useState, useEffect } from 'react';
import Sidebar from '../componets/Sidebar';
import CardReserva from '../componets/CardReserva';

import { obtenerBartenders } from '../services/BartenderService';
import { obtenerDjs } from '../services/DjService';
import { obtenerSalones } from '../services/SalonService';
import { obtenerClientes } from '../services/ClienteService';
import { reservaService } from '../services/ReservaService';

const PaginaReserva = () => {
    const [reservas, setReservas] = useState([]);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [loading, setLoading] = useState(true);

    const [catalogos, setCatalogos] = useState({ 
        salones: [], 
        djs: [], 
        bartenders: [], 
        clientes: [] 
    });

    const [nuevaReserva, setNuevaReserva] = useState({
        salonId: '',
        usuarioId: '',
        fechaInicio: '',
        fechaFin: '',
        cantidadInvitados: 0,
        djId: null,
        djInicio: '',
        djFin: '',
        bartenderId: null,
        bartenderInicio: '',
        bartenderFin: ''
    });

    const cargarTodo = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');

            const [res, s, d, b, c] = await Promise.all([
                fetch('http://localhost:7040/api/reservas', {
                    headers: { 'Authorization': `Bearer ${token}` }
                }).then(r => r.ok ? r.json() : []),
                obtenerSalones(token),
                obtenerDjs(token),
                obtenerBartenders(token),
                obtenerClientes(token)
            ]);

            setReservas(res);
            setCatalogos({ 
                salones: s || [], 
                djs: d || [], 
                bartenders: b || [], 
                clientes: c || [] 
            });
        } catch (error) {
            console.error("Error al cargar datos", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        cargarTodo();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');

            // LIMPIEZA DE DATOS: Esto evita el Error 400
            const dtoParaEnviar = {
                salonId: nuevaReserva.salonId,
                usuarioId: nuevaReserva.usuarioId,
                fechaInicio: nuevaReserva.fechaInicio,
                fechaFin: nuevaReserva.fechaFin,
                cantidadInvitados: parseInt(nuevaReserva.cantidadInvitados),
                
                // Si el ID es vacío, mandamos null. Si hay ID, mandamos la fecha, sino null.
                djId: nuevaReserva.djId || null,
                djInicio: nuevaReserva.djId && nuevaReserva.djInicio ? nuevaReserva.djInicio : null,
                djFin: nuevaReserva.djId && nuevaReserva.djFin ? nuevaReserva.djFin : null,

                bartenderId: nuevaReserva.bartenderId || null,
                bartenderInicio: nuevaReserva.bartenderId && nuevaReserva.bartenderInicio ? nuevaReserva.bartenderInicio : null,
                bartenderFin: nuevaReserva.bartenderId && nuevaReserva.bartenderFin ? nuevaReserva.bartenderFin : null
            };

            await reservaService.crearReserva(dtoParaEnviar, token);
            alert("¡Reserva guardada exitosamente!");
            setMostrarFormulario(false);
            cargarTodo(); 
        } catch (error) {
            console.error("Error completo:", error);
            alert("Error al guardar: " + error.message);
        }
    };

    return (
        <div className="flex min-h-screen bg-[#0a0a0b] text-white">
            <main className="flex-1 p-8 overflow-y-auto">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-4xl font-black uppercase tracking-tighter text-[#f1a33c]">Mis Reservas</h1>
                        <p className="text-gray-500 text-sm">Gestiona tus eventos y servicios</p>
                    </div>
                    <button
                        onClick={() => setMostrarFormulario(!mostrarFormulario)}
                        className="bg-[#f1a33c] text-black font-black py-3 px-8 rounded-xl transition-all hover:bg-orange-500 active:scale-95 uppercase text-xs tracking-widest"
                    >
                        {mostrarFormulario ? "✕ Cerrar" : "＋ Nueva Reserva"}
                    </button>
                </div>

                {mostrarFormulario ? (
                    <div className="max-w-4xl mx-auto bg-[#11141d] p-10 rounded-3xl border border-gray-800 shadow-2xl">
                        <form onSubmit={handleSubmit} className="space-y-10">
                            <div className="space-y-6">
                                <h3 className="text-orange-400 font-black text-xs uppercase tracking-[0.2em] border-b border-gray-800 pb-3">1. Información General</h3>
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-[10px] text-gray-500 font-bold uppercase">Cliente Asociado</label>
                                        <select 
                                            className="bg-[#1e222d] p-4 rounded-xl border border-gray-800 text-white outline-none focus:border-orange-500"
                                            onChange={(e) => setNuevaReserva({...nuevaReserva, usuarioId: e.target.value})}
                                            required
                                        >
                                            <option value="">Seleccione cliente...</option>
                                            {catalogos.clientes.map(c => <option key={c.id} value={c.id}>{c.nombre} {c.apellido}</option>)}
                                        </select>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-[10px] text-gray-500 font-bold uppercase">Salón de Eventos</label>
                                        <select 
                                            className="bg-[#1e222d] p-4 rounded-xl border border-gray-800 text-white outline-none focus:border-orange-500"
                                            onChange={(e) => setNuevaReserva({...nuevaReserva, salonId: e.target.value})}
                                            required
                                        >
                                            <option value="">Seleccione salón...</option>
                                            {catalogos.salones.map(s => <option key={s.id} value={s.id}>{s.nombre} - Cap. {s.capacidad}</option>)}
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-[10px] text-gray-500 font-bold uppercase">Inicio</label>
                                        <input type="datetime-local" className="bg-[#1e222d] p-4 rounded-xl border border-gray-800 text-sm text-white"
                                            onChange={(e) => setNuevaReserva({...nuevaReserva, fechaInicio: e.target.value})} required />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-[10px] text-gray-500 font-bold uppercase">Finalización</label>
                                        <input type="datetime-local" className="bg-[#1e222d] p-4 rounded-xl border border-gray-800 text-sm text-white"
                                            onChange={(e) => setNuevaReserva({...nuevaReserva, fechaFin: e.target.value})} required />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-[10px] text-gray-500 font-bold uppercase">Invitados</label>
                                        <input type="number" className="bg-[#1e222d] p-4 rounded-xl border border-gray-800 text-sm text-white"
                                            onChange={(e) => setNuevaReserva({...nuevaReserva, cantidadInvitados: e.target.value})} required />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <h3 className="text-orange-400 font-black text-xs uppercase tracking-[0.2em] border-b border-gray-800 pb-3">2. Servicios Premium</h3>
                                <div className="grid grid-cols-2 gap-8">
                                    {/* DJ */}
                                    <div className="p-6 bg-[#0a0a0b] rounded-2xl border border-gray-800 space-y-4">
                                        <h3 className="text-white font-bold text-sm uppercase italic">🎧 Servicio DJ</h3>
                                        <select 
                                            className="w-full bg-[#1e222d] p-3 rounded-lg border border-gray-800 text-xs text-white"
                                            onChange={(e) => setNuevaReserva({...nuevaReserva, djId: e.target.value || null})}
                                        >
                                            <option value="">Sin DJ</option>
                                            {catalogos.djs.map(dj => <option key={dj.id} value={dj.id}>{dj.nombreArtistico}</option>)}
                                        </select>
                                        {nuevaReserva.djId && (
                                            <div className="space-y-3 pt-2">
                                                <input type="datetime-local" className="w-full bg-[#1e222d] p-2 rounded border border-gray-800 text-[10px] text-white"
                                                    onChange={(e) => setNuevaReserva({...nuevaReserva, djInicio: e.target.value})} />
                                                <input type="datetime-local" className="w-full bg-[#1e222d] p-2 rounded border border-gray-800 text-[10px] text-white"
                                                    onChange={(e) => setNuevaReserva({...nuevaReserva, djFin: e.target.value})} />
                                            </div>
                                        )}
                                    </div>

                                    {/* BARTENDER */}
                                    <div className="p-6 bg-[#0a0a0b] rounded-2xl border border-gray-800 space-y-4">
                                        <h3 className="text-white font-bold text-sm uppercase italic">🍸 Bartender</h3>
                                        <select 
                                            className="w-full bg-[#1e222d] p-3 rounded-lg border border-gray-800 text-xs text-white"
                                            onChange={(e) => setNuevaReserva({...nuevaReserva, bartenderId: e.target.value || null})}
                                        >
                                            <option value="">Sin Bartender</option>
                                            {catalogos.bartenders.map(b => <option key={b.id} value={b.id}>{b.nombre}</option>)}
                                        </select>
                                        {nuevaReserva.bartenderId && (
                                            <div className="space-y-3 pt-2">
                                                <input type="datetime-local" className="w-full bg-[#1e222d] p-2 rounded border border-gray-800 text-[10px] text-white"
                                                    onChange={(e) => setNuevaReserva({...nuevaReserva, bartenderInicio: e.target.value})} />
                                                <input type="datetime-local" className="w-full bg-[#1e222d] p-2 rounded border border-gray-800 text-[10px] text-white"
                                                    onChange={(e) => setNuevaReserva({...nuevaReserva, bartenderFin: e.target.value})} />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <button type="submit" className="w-full py-5 bg-[#f1a33c] text-black font-black rounded-2xl hover:bg-orange-500 transition-all uppercase tracking-[0.3em] text-sm">
                                Confirmar Reservación
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {loading ? (
                             <p className="text-center col-span-full">Cargando...</p>
                        ) : (
                            reservas.map(res => <CardReserva key={res.id} reserva={res} />)
                        )}
                    </div>
                )}
            </main>
        </div>
    );
};

export default PaginaReserva;