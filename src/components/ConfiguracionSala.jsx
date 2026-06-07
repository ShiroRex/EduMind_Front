import React from 'react';

export default function ConfiguracionSala({ cerrar, invitar }) {
  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl p-8 w-full max-w-lg shadow-2xl relative">
        <button onClick={cerrar} className="absolute top-6 right-6 text-slate-400 hover:text-slate-700"><span className="material-symbols-rounded">close</span></button>
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Configuración de la Sala</h2>
        
        <div className="space-y-4">
           <button onClick={invitar} className="w-full bg-violet-600 text-white py-3 rounded-xl font-medium">Invitar nuevos miembros</button>
           <button className="w-full bg-rose-50 text-rose-600 py-3 rounded-xl font-medium">Eliminar Sala</button>
        </div>
      </div>
    </div>
  );
}