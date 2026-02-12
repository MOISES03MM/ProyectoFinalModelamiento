import React from 'react'

const ClienteCard = ({ cliente }) => (
  <div className="bg-[#161b26] p-6 rounded-2xl border border-gray-800 hover:border-[#f59e0b]/50 transition-all group shadow-lg">
    <div className="flex items-center gap-4 mb-4">
      <div className="w-12 h-12 bg-[#f59e0b]/10 rounded-full flex items-center justify-center text-[#f59e0b] text-xl font-bold">
        {cliente.nombre[0]}{cliente.apellido[0]}
      </div>
      <div>
        <h3 className="text-lg font-bold text-white group-hover:text-[#f59e0b] transition-colors">
          {cliente.nombre} {cliente.apellido}
        </h3>
        <p className="text-gray-500 text-sm">Cliente Registrado</p>
      </div>
    </div>
    
    <div className="space-y-3 border-t border-gray-800 pt-4">
      <div className="flex items-center gap-2 text-gray-400 text-sm">
        <span>📧</span>
        <span className="truncate">{cliente.email}</span>
      </div>
    </div>

    <button className="w-full mt-6 py-2 bg-[#1e222d] hover:bg-[#f59e0b] hover:text-black text-white rounded-lg transition-all font-medium text-sm">
      Ver Historial de Reservas
    </button>
  </div>
);

export default ClienteCard;