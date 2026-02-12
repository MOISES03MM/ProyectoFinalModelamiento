import React from 'react';

const CardReserva = ({ reserva, alEliminar }) => {
  return (
    <div className="bg-[#11141d] border border-gray-800 rounded-2xl p-6 hover:border-[#f1a33c]/50 transition-all shadow-xl group relative">
      {/* Badge de ID o Estado */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-[#f1a33c] font-black text-xl tracking-tight uppercase">
            {reserva.salon?.nombre || 'Evento'}
          </h3>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">
             {reserva.usuario?.nombre} {reserva.usuario?.apellido}
          </p>
        </div>
        <span className="bg-[#f1a33c]/10 text-[#f1a33c] text-[10px] font-black px-3 py-1 rounded-full uppercase">
          Confirmada
        </span>
      </div>

      {/* Cuerpo de la tarjeta estilo 'oscuro' */}
      <div className="space-y-3 mb-6 bg-[#0a0a0b] p-4 rounded-xl border border-gray-800/50">
        <div className="flex items-center gap-3 text-sm text-gray-300">
          <span className="text-orange-500">📅</span> 
          {new Date(reserva.fechaInicio).toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' })}
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-300">
          <span className="text-orange-500">👥</span> {reserva.cantidadInvitados} Invitados
        </div>
        
        <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-800">
          {reserva.djId && (
            <span className="text-[9px] font-bold uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-1 rounded">
              🎧 DJ Incluido
            </span>
          )}
          {reserva.bartenderId && (
            <span className="text-[9px] font-bold uppercase bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-1 rounded">
              🍸 Bartender
            </span>
          )}
        </div>
      </div>

      {/* Botón de acción */}
      <button 
        onClick={() => alEliminar(reserva.id)}
        className="w-full py-3 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl text-xs font-bold transition-all border border-red-500/20 uppercase tracking-widest"
      >
        Cancelar Reserva
      </button>
    </div>
  );
};

export default CardReserva;