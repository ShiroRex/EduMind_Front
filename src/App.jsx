import React, { useState } from 'react';
import MainLayout from './layouts/MainLayout';
import Chat from './pages/Chat';
import Examenes from './pages/Examenes';
import Dashboard from './pages/Dashboard';
import Salas from './pages/Salas';
import SalaDetalle from './pages/SalaDetalle';

function App() {
  const [vistaActual, setVistaActual] = useState('chat'); 
  const [salaSeleccionada, setSalaSeleccionada] = useState(null);

  const entrarASala = (idSala) => {
    setSalaSeleccionada(idSala);
    setVistaActual('sala_detalle');
  };

  return (
    <MainLayout vistaActual={vistaActual} setVistaActual={setVistaActual}>
      
      {vistaActual === 'dashboard' && <Dashboard />}
      {vistaActual === 'salas' && <Salas onEntrarSala={entrarASala} />}
      {vistaActual === 'chat' && <Chat />}
      {vistaActual === 'examenes' && <Examenes />}
      
      {vistaActual === 'sala_detalle' && (
        <SalaDetalle 
          salaId={salaSeleccionada} 
          volver={() => setVistaActual('salas')} 
        />
      )}
      
    </MainLayout>
  );
}

export default App;