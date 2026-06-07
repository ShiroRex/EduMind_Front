import React, { useState, useRef } from 'react';
import { apiService } from '../services/api';

function SalaDetalle({ salaId, volver }) {
  const [modalConfig, setModalConfig] = useState(false);
  const [correoInvitacion, setCorreoInvitacion] = useState('');
  const [rolInvitacion, setRolInvitacion] = useState('miembro');
  
  const [miembrosSala, setMiembrosSala] = useState([
    { id: 1, nombre: "Tú", rol: "admin", correo: "tu@gmail.com" }
  ]);

  const salaMock = {
    nombre: "Investigación Zona Turística",
    descripcion: "Análisis de encuestas y percepciones ciudadanas.",
    color: "bg-violet-600",
  };
  
  const [mensajes, setMensajes] = useState([]);
  const [texto, setTexto] = useState('');
  const [cargando, setCargando] = useState(false);
  const [subiendo, setSubiendo] = useState(false);
  const [idDoc, setIdDoc] = useState(null); 
  
  const [miRol, setMiRol] = useState('admin');
  const fileInputRef = useRef(null);

  const enviarInvitacion = (e) => {
    e.preventDefault();
    const nuevo = { id: Date.now(), nombre: correoInvitacion.split('@')[0], rol: rolInvitacion, correo: correoInvitacion };
    setMiembrosSala([...miembrosSala, nuevo]);
    setCorreoInvitacion('');
  };

  const expulsarMiembro = (id) => {
    if (window.confirm("¿Estás seguro de que deseas expulsar a este miembro de la sala?")) {
      setMiembrosSala(miembrosSala.filter(m => m.id !== id));
    }
  };

  const handleSubirArchivo = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setSubiendo(true);
    try {
      const data = await apiService.subirDocumento(file);
      const idGuardado = data.id_documento_sqlite || data.id || data.id_documento;
      setIdDoc(idGuardado); 
      setMensajes(prev => [...prev, { id: Date.now(), rol: 'ia', texto: "Documento agregado a la sala exitosamente. Ya pueden hacer consultas sobre él." }]);
    } catch (error) {
      setMensajes(prev => [...prev, { id: Date.now(), rol: 'ia', texto: "Error al subir el archivo, la base de datos no respondió." }]);
    } finally {
      setSubiendo(false);
      if(fileInputRef.current) fileInputRef.current.value = ''; 
    }
  };

  const enviarMensaje = async (e) => {
    e.preventDefault();
    if (!texto.trim() || cargando) return;
    
    if (!idDoc) {
      setMensajes(prev => [...prev, { id: Date.now(), rol: 'ia', texto: "Aún no se ha validado ningún documento en la sala. Súbelo usando el clip por favor." }]);
      return;
    }

    const nuevoMensaje = { id: Date.now(), rol: 'usuario', texto };
    setMensajes(prev => [...prev, nuevoMensaje]);
    setTexto('');
    setCargando(true);

    try {
      const data = await apiService.enviarMensajeIA(nuevoMensaje.texto, idDoc);
      if (data && data.respuesta_ia) {
        setMensajes(prev => [...prev, { id: Date.now() + 1, rol: 'ia', texto: data.respuesta_ia }]);
      } else {
        throw new Error("Respuesta vacía");
      }
    } catch (err) {
      console.error(err);
      setMensajes(prev => [...prev, { id: Date.now() + 1, rol: 'ia', texto: "Hubo un corte de conexión con el servidor IA. Intenta enviar la pregunta otra vez." }]);
    } finally {
      setCargando(false); 
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#f8f9fc] font-sans w-full">
      <input type="file" ref={fileInputRef} onChange={handleSubirArchivo} className="hidden" accept=".pdf,.txt" />
      
      <header className="bg-white border-b border-slate-200 p-6 flex items-center justify-between z-10 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={volver} className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 transition-colors">
            <span className="material-symbols-rounded">arrow_back</span>
          </button>
          <div className={`w-12 h-12 rounded-xl ${salaMock.color} flex items-center justify-center text-white shadow-sm`}>
             {/* Aquí está el cambio a groups */}
             <span className="material-symbols-rounded">groups</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">{salaMock.nombre}</h2>
            {/* 2. Pluralización dinámica y texto eliminado */}
            <p className="text-slate-500 text-sm">
              {miembrosSala.length} {miembrosSala.length === 1 ? 'miembro' : 'miembros'}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          {miRol === 'admin' && (
            <button 
              onClick={() => setModalConfig(true)} 
              className="border border-slate-200 hover:bg-slate-50 text-slate-600 px-4 py-2 rounded-xl font-medium flex items-center gap-2 transition-colors shadow-sm"
            >
              <span className="material-symbols-rounded text-lg">settings</span>
              Configuración
            </button>
          )}
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        <div className="flex-1 flex flex-col relative bg-[#f8f9fc]">
          
          {subiendo && <div className="absolute top-0 left-0 h-1 bg-violet-500 animate-pulse w-full z-10"></div>}

          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            {mensajes.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                <span className="material-symbols-rounded text-6xl text-slate-300">smart_toy</span>
                <p className="text-lg font-medium">Envíen un mensaje o suban un documento para comenzar</p>
              </div>
            ) : (
              mensajes.map(m => (
                <div key={m.id} className={`flex ${m.rol === 'usuario' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] p-4 rounded-2xl shadow-sm leading-relaxed ${
                    m.rol === 'usuario' 
                      ? 'bg-violet-600 text-white rounded-br-none' 
                      : 'bg-white text-slate-700 border border-slate-100 rounded-bl-none'
                  }`}>
                    {m.texto}
                  </div>
                </div>
              ))
            )}
            
            {cargando && (
              <div className="flex justify-start">
                 <div className="bg-white text-slate-500 border border-slate-100 p-4 rounded-2xl rounded-bl-none shadow-sm flex gap-2 items-center">
                   <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce"></div>
                   <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce delay-75"></div>
                   <div className="w-2 h-2 bg-violet-400 rounded-full animate-bounce delay-150"></div>
                 </div>
              </div>
            )}
          </div>
          
          <div className="p-6 bg-[#f8f9fc]">
            <form onSubmit={enviarMensaje} className="flex gap-3 bg-slate-200/60 p-2 rounded-2xl border border-slate-300/50 items-center focus-within:bg-white focus-within:ring-2 focus-within:ring-violet-200 transition-all">
              <button type="button" onClick={() => fileInputRef.current.click()} className="p-3 text-slate-500 hover:text-violet-600 transition-colors shrink-0">
                <span className="material-symbols-rounded">attach_file</span>
              </button>
              
              <input 
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="Escribe un mensaje en el grupo..."
                className="flex-1 bg-transparent border-none outline-none text-slate-700 placeholder-slate-400 font-medium"
              />

              <button type="submit" disabled={cargando || subiendo} className="p-3 bg-violet-300 text-violet-700 hover:bg-violet-400 hover:text-white rounded-xl transition-colors disabled:opacity-50 shrink-0 flex items-center justify-center">
                <span className="material-symbols-rounded text-lg">send</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {modalConfig && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 w-full max-w-lg shadow-2xl relative max-h-[90vh] overflow-y-auto border border-slate-100">
            <button onClick={() => setModalConfig(false)} className="absolute top-6 right-6 text-slate-400 hover:text-slate-700 hover:bg-slate-100 p-2 rounded-full transition-colors">
              <span className="material-symbols-rounded">close</span>
            </button>
            
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                <span className="material-symbols-rounded">settings</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Configuración</h2>
            </div>
            
            <div className="mb-8">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="material-symbols-rounded text-base">person_add</span> Invitar al equipo
              </h3>
              <form onSubmit={enviarInvitacion} className="flex gap-2">
                <input 
                  type="email" 
                  required 
                  value={correoInvitacion} 
                  onChange={(e) => setCorreoInvitacion(e.target.value)} 
                  placeholder="correo@ejemplo.com" 
                  className="flex-1 bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:bg-white focus:border-violet-300 focus:ring-4 focus:ring-violet-50 transition-all text-slate-700 font-medium placeholder-slate-400" 
                />
                <select 
                  value={rolInvitacion} 
                  onChange={(e) => setRolInvitacion(e.target.value)} 
                  className="w-32 bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:bg-white focus:border-violet-300 focus:ring-4 focus:ring-violet-50 transition-all text-slate-700 font-medium cursor-pointer"
                >
                  <option value="miembro">Miembro</option> 
                  <option value="admin">Admin</option>
                </select>
                <button type="submit" className="bg-violet-600 hover:bg-violet-700 text-white p-3 rounded-xl transition-colors flex items-center justify-center shadow-sm">
                  <span className="material-symbols-rounded">send</span>
                </button>
              </form>
            </div>

            <hr className="border-slate-100 mb-8" />

            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="material-symbols-rounded text-base">group</span> Miembros Actuales ({miembrosSala.length})
              </h3>
              <div className="space-y-3">
                {miembrosSala.map(m => (
                  <div key={m.id} className="flex justify-between items-center bg-white border border-slate-200 p-3 rounded-2xl shadow-sm hover:border-violet-200 transition-colors group">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center text-violet-700 font-bold text-sm">
                        {m.nombre.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-slate-800 text-sm font-bold leading-tight">{m.nombre}</p>
                        <p className="text-slate-500 text-xs mt-0.5">{m.correo}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md ${m.rol === 'admin' ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-500'}`}>
                        {m.rol}
                      </span>
                      
                      {m.id !== 1 && miRol === 'admin' && (
                        <button 
                          onClick={() => expulsarMiembro(m.id)}
                          title="Expulsar miembro"
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <span className="material-symbols-rounded text-lg">person_remove</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default SalaDetalle;