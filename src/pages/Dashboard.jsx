import React from 'react';

function Dashboard() {
  const diasSemana = [
    { dia: 'Dom', valor: 30, color: 'bg-pink-500' },
    { dia: 'Lun', valor: 0, color: 'bg-transparent' },
    { dia: 'Mar', valor: 0, color: 'bg-transparent' },
    { dia: 'Mié', valor: 65, color: 'bg-yellow-400' },
    { dia: 'Jue', valor: 0, color: 'bg-transparent' },
    { dia: 'Vie', valor: 0, color: 'bg-transparent' },
    { dia: 'Sáb', valor: 0, color: 'bg-transparent' },
  ];

  return (
    <div className="flex-1 bg-[#f8f9fc] p-8 font-sans overflow-y-auto h-full">
      <h1 className="text-4xl font-bold text-slate-900 mb-8 tracking-tight">¡Bienvenido!</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        
        <div className="bg-gradient-to-br from-violet-400 to-fuchsia-500 rounded-3xl p-6 text-white shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-white/80 text-sm font-medium mb-1">Racha actual</p>
            <div className="flex items-end gap-2">
              <span className="material-symbols-rounded text-orange-300 text-3xl">local_fire_department</span>
              <span className="text-4xl font-bold leading-none">6</span>
              <span className="text-white/90 font-medium mb-1">días</span>
            </div>
          </div>
          <div className="flex justify-between mt-6 text-xs font-bold text-white/60">
            {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((letra, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${i < 6 ? 'bg-white/20 text-white' : 'bg-white/10'}`}>
                  {i < 6 && <span className="material-symbols-rounded text-[14px] text-orange-300">local_fire_department</span>}
                </div>
                <span>{letra}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col justify-center">
          <div className="bg-blue-50 w-10 h-10 rounded-xl flex items-center justify-center text-blue-500 mb-4">
            <span className="material-symbols-rounded">schedule</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-slate-800">45</span>
            <span className="text-slate-500 font-medium">min</span>
          </div>
          <p className="text-slate-400 text-sm mt-1">Tiempo de Estudio</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col justify-center">
          <div className="bg-purple-50 w-10 h-10 rounded-xl flex items-center justify-center text-purple-500 mb-4">
            <span className="material-symbols-rounded">description</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-slate-800">11</span>
            <span className="text-slate-500 font-medium">docs</span>
          </div>
          <p className="text-slate-400 text-sm mt-1">Documentos procesados</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col justify-center">
          <div className="bg-green-50 w-10 h-10 rounded-xl flex items-center justify-center text-green-500 mb-4">
            <span className="material-symbols-rounded">trending_up</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-slate-800">85</span>
            <span className="text-slate-500 font-medium">%</span>
          </div>
          <p className="text-slate-400 text-sm mt-1">Promedio de exámenes</p>
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800">Actividad semanal</h2>
          <p className="text-slate-500 text-sm mb-8">Minutos de estudio por día</p>
          
          <div className="relative h-48 flex items-end justify-between">
            <div className="absolute inset-0 flex flex-col justify-between z-0">
              {[40, 30, 20, 10, 0].map((val) => (
                <div key={val} className="flex items-center w-full">
                  <span className="text-slate-400 text-sm w-8">{val}</span>
                  <div className="flex-1 border-b border-slate-100"></div>
                </div>
              ))}
            </div>
            
            <div className="relative z-10 flex justify-between w-full pl-10 pr-2">
              {diasSemana.map((item, index) => (
                <div key={index} className="flex flex-col items-center gap-3 w-10">
                  <div className="w-full h-40 flex items-end justify-center">
                    <div 
                      className={`w-full rounded-sm ${item.color}`} 
                      style={{ height: `${(item.valor / 65) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-slate-500 text-xs font-medium">{item.dia}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;