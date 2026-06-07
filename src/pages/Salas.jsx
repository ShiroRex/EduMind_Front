import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

function Salas({ onEntrarSala }) {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [salas, setSalas] = useState([]);
  const [cargando, setCargando] = useState(false);
  
  const [miRol, setMiRol] = useState('admin'); 

  const colores = ['bg-blue-600', 'bg-violet-600', 'bg-green-500', 'bg-orange-400', 'bg-red-500', 'bg-pink-500'];
  
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    color: colores[1],
    privada: false
  });

  useEffect(() => {
    cargarSalas();
  }, []);

  const cargarSalas = async () => {
    try {
      const data = await apiService.obtenerSalas();
      setSalas(data);
    } catch (error) {
      console.error("Error cargando salas:", error);
    }
  };

  const sanitizar = (texto) => texto.replace(/[<>]/g, "");

  const handleCrearSala = async () => {
    if (!formData.nombre.trim()) return;
    setCargando(true);
    
    const datosLimpios = {
      ...formData,
      nombre: sanitizar(formData.nombre),
      descripcion: sanitizar(formData.descripcion)
    };
    
    try {
      await apiService.crearSala(datosLimpios);
      setModalAbierto(false);
      setFormData({ nombre: '', descripcion: '', color: colores[1], privada: false });
      cargarSalas();
    } catch (error) {
      console.error("Error al crear la sala:", error);
    } finally {
      setCargando(false);
    }
  };

  const eliminarSala = async (e, id) => {
    e.stopPropagation();
    if(window.confirm("¿Estás seguro de eliminar esta sala?")) {
      try {
        await fetch(`http://127.0.0.1:8000/salas/${id}`, { method: 'DELETE' });
        cargarSalas();
      } catch (error) {
        console.error("Error al borrar:", error);
      }
    }
  };

  return (
    <div className="flex-1 bg-[#f8f9fc] p-8 font-sans overflow-y-auto h-full relative">
      
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2 tracking-tight">Salas de Estudio</h1>
          <p className="text-slate-500 text-lg">Colabora y estudia en grupo</p>
        </div>
        <button 
          onClick={() => setModalAbierto(true)}
          className="bg-[#2a2a3c] hover:bg-[#1f1f2e] text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 transition-colors shadow-sm"
        >
          <span className="material-symbols-rounded">add</span> Nueva sala
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {salas.length === 0 ? (
           <p className="text-slate-400 col-span-full">No hay salas creadas aún.</p>
        ) : (
          salas.map(sala => (
            <div 
              key={sala.id} 
              onClick={() => onEntrarSala && onEntrarSala(sala.id)} 
              className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:border-violet-300 transition-all cursor-pointer transform hover:-translate-y-1 relative"
            >
              {miRol === 'admin' && (
                <div className="absolute top-4 right-4">
                  <button onClick={(e) => eliminarSala(e, sala.id)} className="text-slate-300 hover:text-rose-500 transition-colors">
                    <span className="material-symbols-rounded">delete</span>
                  </button>
                </div>
              )}

              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-xl ${sala.color} flex items-center justify-center text-white`}>
                  <span className="material-symbols-rounded">groups</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg leading-tight">{sala.nombre}</h3>
                  <p className="text-slate-400 text-sm mt-1">{sala.total_miembros || 1} miembros</p>
                </div>
              </div>
              <p className="text-slate-600 text-sm line-clamp-2">{sala.descripcion}</p>
            </div>
          ))
        )}
      </div>

      {modalAbierto && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl relative">
            <button onClick={() => setModalAbierto(false)} className="absolute top-6 right-6 text-slate-400 hover:text-slate-700">
              <span className="material-symbols-rounded">close</span>
            </button>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Crear nueva sala</h2>
            <div className="space-y-5">
              <input 
                type="text" value={formData.nombre} onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                placeholder="Nombre de la sala..." className="w-full border border-violet-300 rounded-xl p-3"
              />
              <textarea 
                value={formData.descripcion} onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
                placeholder="Descripción..." className="w-full border border-slate-300 rounded-xl p-3 h-24"
              />
              <button 
                onClick={handleCrearSala} disabled={cargando}
                className="w-full bg-violet-600 hover:bg-violet-700 text-white font-medium py-3 rounded-xl"
              >
                {cargando ? 'Creando...' : 'Crear sala'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Salas;