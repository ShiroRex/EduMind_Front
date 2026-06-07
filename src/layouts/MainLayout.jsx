import React, { useState } from 'react';

// Ahora recibimos vistaActual y setVistaActual como "props" (parámetros)
export default function MainLayout({ children, vistaActual, setVistaActual }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside 
        className={`${isCollapsed ? 'w-20' : 'w-64'} transition-all duration-300 bg-[#212130] text-white flex flex-col`}
      >
        {/* Logo Area */}
        <div className="p-6 flex items-center gap-3 border-b border-slate-700/50">
          <div className="bg-white/10 p-2 rounded-lg text-violet-400 flex items-center justify-center">
            <span className="material-symbols-rounded">school</span>
          </div>
          {!isCollapsed && <h1 className="text-xl font-bold tracking-wide">EduMind</h1>}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <NavItem 
            icon="grid_view" 
            label="Dashboard" 
            isCollapsed={isCollapsed} 
            active={vistaActual === 'dashboard'}
            onClick={() => setVistaActual('dashboard')}
          />
          <NavItem 
            icon="group" 
            label="Salas de Estudio" 
            isCollapsed={isCollapsed} 
            active={vistaActual === 'salas'}
            onClick={() => setVistaActual('salas')}
          />
          <NavItem 
            icon="chat" 
            label="Chat con IA" 
            isCollapsed={isCollapsed} 
            active={vistaActual === 'chat'}
            onClick={() => setVistaActual('chat')}
          />
          <NavItem 
            icon="quiz" 
            label="Exámenes" 
            isCollapsed={isCollapsed} 
            active={vistaActual === 'examenes'}
            onClick={() => setVistaActual('examenes')}
          />
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-700/50 space-y-2">
          {/* Botón para colapsar/expandir */}
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-full flex items-center p-3 rounded-xl text-slate-400 hover:bg-white/5 transition-colors justify-center"
            title={isCollapsed ? "Expandir menú" : "Ocultar menú"}
          >
             <span className="material-symbols-rounded">
               {isCollapsed ? 'chevron_right' : 'keyboard_tab'}
             </span>
          </button>

          {/* Botón Cerrar Sesión */}
          <button className="w-full flex items-center p-3 rounded-xl text-[#f472b6] hover:bg-rose-500/10 transition-colors gap-3 overflow-hidden">
            <span className="material-symbols-rounded text-rose-400 shrink-0">logout</span>
            {!isCollapsed && <span className="font-medium text-rose-400 whitespace-nowrap">Cerrar Sesión</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {children}
      </main>
    </div>
  );
}

// Modificamos NavItem para que escuche el "onClick"
function NavItem({ icon, label, isCollapsed, active, onClick }) {
  return (
    <button 
      onClick={onClick} // <- Aquí conectamos el clic
      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all overflow-hidden ${
        active ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/20' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
      }`}
      title={label}
    >
      <span className="material-symbols-rounded shrink-0">{icon}</span>
      {!isCollapsed && <span className="font-medium whitespace-nowrap">{label}</span>}
    </button>
  );
}