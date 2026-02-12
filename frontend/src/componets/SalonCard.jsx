import React from 'react'
const SalonCard = ({ salon }) => (
  <div className="bg-[#161b26] p-6 rounded-2xl border border-gray-800 hover:border-[#f59e0b]/50 transition-all group">
    <div className="flex justify-between items-start mb-4">
      <h3 className="text-xl font-bold text-white group-hover:text-[#f59e0b]">{salon.nombre}</h3>
      <span className="bg-[#f59e0b]/10 text-[#f59e0b] px-3 py-1 rounded-full text-xs font-bold">
        Capacidad: {salon.capacidad}
      </span>
    </div>
    <div className="text-gray-400 text-sm space-y-2">
      <p>📍 Ubicación: {salon.ubicacion || 'Centro de Eventos'}</p>
      <p className="text-2xl font-bold text-white mt-4">
        ${salon.precioPorHora}<span className="text-sm text-gray-500 font-normal"> /hora</span>
      </p>
    </div>
    <button className="w-full mt-6 py-2 bg-transparent border border-gray-700 rounded-lg hover:bg-gray-800 transition-colors">
      Ver Detalles
    </button>
  </div>
);

export default SalonCard;