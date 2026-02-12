import React from 'react'

const DjCard = ({ dj }) => (
  <div className="bg-[#161b26] p-6 rounded-2xl border border-gray-800 hover:border-[#f59e0b]/50 transition-all group shadow-lg">
    <div className="flex justify-between items-start mb-4">
      <div>
        <h3 className="text-xl font-bold text-white group-hover:text-[#f59e0b]">
          {dj.nombreArtistico || "DJ Invitado"}
        </h3>
        <p className="text-gray-500 text-sm">{dj.nombre}</p>
      </div>
      <span className="bg-[#f59e0b]/10 text-[#f59e0b] px-3 py-1 rounded-full text-xs font-bold">
        ID: {dj.cedula}
      </span>
    </div>
    <div className="text-gray-400 text-sm space-y-2">
      <p>🎧 Género: Mezcla variada</p>
      <div className="flex items-baseline gap-1 mt-4">
        <span className="text-2xl font-bold text-white">${dj.precioPorHora}</span>
        <span className="text-gray-500">/hora</span>
      </div>
    </div>
    <button className="w-full mt-6 py-2.5 bg-[#1e222d] hover:bg-gray-800 text-white border border-gray-700 rounded-lg transition-colors font-medium">
      Ver Setlist
    </button>
  </div>
);

export default DjCard;