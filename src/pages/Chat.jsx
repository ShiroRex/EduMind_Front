import React, { useState, useRef, useEffect } from 'react';
import { apiService } from '../services/api';

function Chat() {
  const [mensajes, setMensajes] = useState(() => JSON.parse(localStorage.getItem('chat_mensajes')) || []);
  const [idDoc, setIdDoc] = useState(() => JSON.parse(localStorage.getItem('chat_idDoc')) || null);
  const [texto, setTexto] = useState('');
  const [cargando, setCargando] = useState(false);
  const [subiendo, setSubiendo] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => { localStorage.setItem('chat_mensajes', JSON.stringify(mensajes)); }, [mensajes]);
  useEffect(() => { localStorage.setItem('chat_idDoc', JSON.stringify(idDoc)); }, [idDoc]);

  const limpiarChat = () => {
    setMensajes([]); setIdDoc(null);
    localStorage.removeItem('chat_mensajes'); localStorage.removeItem('chat_idDoc');
  };

  const procesarArchivo = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setSubiendo(true);
    try {
      const data = await apiService.subirDocumento(file);
      setIdDoc(data.id_documento_sqlite);
      setMensajes(prev => [...prev, { id: Date.now(), rol: 'ia', texto: "Documento cargado y analizado correctamente. Ya puedes hacerme preguntas sobre él." }]);
    } catch (err) {
      setMensajes(prev => [...prev, { id: Date.now(), rol: 'ia', texto: "Error al subir el archivo, intenta de nuevo." }]);
    } finally {
      setSubiendo(false);
    }
  };

  const enviarMensaje = async (e) => {
    e.preventDefault();
    if (!texto.trim() || cargando) return;
    if (!idDoc) {
        setMensajes(prev => [...prev, { id: Date.now(), rol: 'ia', texto: "Por favor, sube un documento primero usando el clip de la barra de texto." }]);
        return;
    }

    const nuevoMensaje = { id: Date.now(), rol: 'usuario', texto };
    setMensajes(prev => [...prev, nuevoMensaje]); 
    setTexto(''); 
    setCargando(true);

    try {
      const data = await apiService.enviarMensajeIA(nuevoMensaje.texto, idDoc);
      setMensajes(prev => [...prev, { id: Date.now() + 1, rol: 'ia', texto: data.respuesta_ia }]);
    } catch (err) {
      setMensajes(prev => [...prev, { id: Date.now() + 1, rol: 'ia', texto: "Lo siento, no pude procesar tu consulta." }]);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="flex h-full bg-slate-50 w-full font-sans">
      <div className="w-72 bg-white border-r border-slate-200 flex flex-col hidden md:flex">
        <div className="p-4 border-b border-slate-200">
          <button onClick={limpiarChat} className="w-full bg-violet-600 hover:bg-violet-700 transition text-white rounded-xl p-3 flex items-center justify-center gap-2 font-medium shadow-sm">
            <span className="material-symbols-rounded text-xl">add</span> Nueva conversación
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <div className="bg-violet-100 text-violet-900 p-3 rounded-xl text-sm font-medium border border-violet-200 cursor-pointer">
            Conversación Actual
            <div className="text-xs text-violet-600 mt-1">
              {mensajes.length} mensajes
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col relative bg-[#f8f9fc]">
        {subiendo && <div className="absolute top-0 left-0 h-1 bg-violet-500 animate-pulse w-full z-10"></div>}

        <header className="p-6 border-b border-slate-200 bg-white flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Conversación 1</h2>
          {mensajes.length > 0 && (
            <button onClick={limpiarChat} className="text-sm font-medium text-slate-500 hover:text-rose-500 bg-slate-100 hover:bg-rose-50 px-4 py-2 rounded-lg transition-colors">
              Limpiar chat
            </button>
          )}
        </header>

        <div className="flex-1 p-6 overflow-y-auto space-y-6">
          {mensajes.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
              <span className="material-symbols-rounded text-6xl text-slate-300">smart_toy</span>
              <p className="text-lg">Envía un mensaje o sube un documento para comenzar</p>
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
            <input type="file" ref={fileInputRef} onChange={procesarArchivo} className="hidden" accept=".pdf,.txt" />
            
            <input 
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Escribe tu mensaje aquí..."
              className="flex-1 bg-transparent border-none outline-none text-slate-700 placeholder-slate-400"
            />

            <button type="submit" disabled={cargando || subiendo} className="p-3 bg-violet-300 text-violet-700 hover:bg-violet-400 hover:text-white rounded-xl transition-colors disabled:opacity-50 shrink-0 flex items-center justify-center">
              <span className="material-symbols-rounded text-lg">send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Chat;