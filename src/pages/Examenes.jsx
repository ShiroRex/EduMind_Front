import React, { useState, useRef } from 'react';
import { apiService } from '../services/api';

function Examenes() {
  const [tabActiva, setTabActiva] = useState('examenes');
  const [materiales, setMateriales] = useState({ examenes: [], flashcards: [] });
  const [cargando, setCargando] = useState(false);
  const [vistaActiva, setVistaActiva] = useState(null);
  const fileInputRef = useRef(null);

  const procesarArchivo = async (e, tipo) => {
    const file = e.target.files[0];
    if (!file) return;

    setCargando(true);

    try {
      const doc = await apiService.subirDocumento(file);
      const idDoc = doc.id_documento_sqlite || doc.id;

      const rawData = await apiService.generarMaterial(
        idDoc,
        tipo === 'examenes' ? 'examen' : 'flashcard'
      );

      if (!rawData || rawData.detail) {
        throw new Error('No se pudo generar el contenido con la IA.');
      }

      let jsonData = rawData;

      if (typeof rawData === 'string') {
        const cleanText = rawData
          .replace(/```json/gi, '')
          .replace(/```/g, '')
          .trim();

        jsonData = JSON.parse(cleanText);
      } else if (rawData.material && typeof rawData.material === 'string') {
        const cleanText = rawData.material
          .replace(/```json/gi, '')
          .replace(/```/g, '')
          .trim();

        jsonData = JSON.parse(cleanText);
      } else if (rawData.material && typeof rawData.material === 'object') {
        jsonData = rawData.material;
      }

      const nuevoItem = {
        id: Date.now(),
        titulo: `${tipo === 'examenes' ? 'Examen' : 'Flashcards'} - ${file.name}`,
        cantidad: tipo === 'examenes' ? '5 preguntas' : '5 tarjetas',
        datos: jsonData
      };

      setMateriales(prev => ({
        ...prev,
        [tipo]: [...prev[tipo], nuevoItem]
      }));
    } catch (err) {
      console.error('Error al procesar:', err);
      alert('Hubo un error al interpretar la respuesta de la IA. Intenta subirlo de nuevo.');
    } finally {
      setCargando(false);
      e.target.value = '';
    }
  };

  const borrarItem = (tipo, id) => {
    setMateriales(prev => ({
      ...prev,
      [tipo]: prev[tipo].filter(item => item.id !== id)
    }));
  };

  if (vistaActiva) {
    return (
      <div className="flex-1 bg-white p-8 font-sans overflow-y-auto h-full">
        <button
          onClick={() => setVistaActiva(null)}
          className="text-slate-500 mb-6 flex items-center hover:text-violet-600 transition-colors"
        >
          <span className="material-symbols-rounded">arrow_back</span>
          Volver a la lista
        </button>

        <h2 className="text-3xl font-bold text-slate-900 mb-8">
          {vistaActiva.titulo}
        </h2>

        <div className="max-w-2xl">
          {vistaActiva.tipo === 'examenes' ? (
            <div className="space-y-6">
              {vistaActiva.datos.examen?.map((q, i) => (
                <div
                  key={i}
                  className="p-6 bg-white border border-slate-200 rounded-3xl shadow-sm"
                >
                  <p className="font-bold text-slate-800 mb-4">
                    {i + 1}. {q.pregunta}
                  </p>

                  <div className="grid gap-2">
                    {q.opciones?.map((opt, idx) => (
                      <button
                        key={idx}
                        className="text-left p-4 bg-slate-50 hover:bg-violet-50 border border-slate-100 rounded-xl transition-colors"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-4">
              {vistaActiva.datos.flashcards?.map((f, i) => (
                <div
                  key={i}
                  className="p-12 bg-violet-600 text-white rounded-3xl min-h-[300px] flex flex-col items-center justify-center text-center shadow-lg group cursor-pointer relative overflow-hidden"
                >
                  <p className="text-2xl font-medium mb-4">{f.pregunta}</p>

                  <div className="absolute inset-0 bg-violet-800 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center p-8">
                    <p className="text-xl text-violet-100">{f.respuesta}</p>
                  </div>

                  <span className="absolute bottom-4 text-violet-300 text-sm opacity-50 group-hover:opacity-0 transition-opacity">
                    Pasa el ratón para ver la respuesta
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-[#f8f9fc] p-8 font-sans overflow-y-auto h-full">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Exámenes</h1>
        <p className="text-slate-500 text-lg">
          Crea cuestionarios, flashcards y mira tus avances
        </p>
      </div>

      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept=".pdf,.txt"
      />

      <div className="bg-slate-200/50 inline-flex p-1 rounded-2xl mb-8 border border-slate-200">
        {['examenes', 'flashcards', 'resultados'].map(tab => (
          <button
            key={tab}
            onClick={() => setTabActiva(tab)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium transition-all ${
              tabActiva === tab
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <span className="material-symbols-rounded text-xl">
              {tab === 'examenes'
                ? 'quiz'
                : tab === 'flashcards'
                ? 'style'
                : 'emoji_events'}
            </span>

            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {(tabActiva === 'examenes' || tabActiva === 'flashcards') && (
        <div className="space-y-4 max-w-2xl">
          <div className="mb-6">
            <button
              onClick={() => {
                fileInputRef.current.onchange = e =>
                  procesarArchivo(e, tabActiva);
                fileInputRef.current.click();
              }}
              disabled={cargando}
              className="w-full border-2 border-dashed border-slate-300 hover:border-violet-400 hover:bg-violet-50 text-slate-500 py-4 rounded-2xl flex items-center justify-center gap-2 transition-all font-medium"
            >
              <span className="material-symbols-rounded">
                {cargando ? 'hourglass_top' : 'attach_file'}
              </span>

              {cargando
                ? 'Generando con IA...'
                : `Agrega un documento para crear ${
                    tabActiva === 'examenes' ? 'examen' : 'flashcards'
                  }`}
            </button>
          </div>

          {materiales[tabActiva].length === 0 && !cargando && (
            <p className="text-slate-400 text-center py-8">
              Aún no tienes {tabActiva} creados.
            </p>
          )}

          {materiales[tabActiva].map(item => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex justify-between items-center group hover:border-violet-200 transition-colors"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  {item.titulo}
                </h3>

                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
                  {item.cantidad}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() =>
                    setVistaActiva({ ...item, tipo: tabActiva })
                  }
                  className="bg-violet-100 text-violet-700 hover:bg-violet-200 px-5 py-2.5 rounded-xl font-medium transition-colors"
                >
                  {tabActiva === 'examenes' ? 'Iniciar' : 'Practicar'}
                </button>

                <button
                  onClick={() => borrarItem(tabActiva, item.id)}
                  className="p-2.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                >
                  <span className="material-symbols-rounded">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tabActiva === 'resultados' && (
        <div className="max-w-2xl bg-white rounded-3xl border border-slate-200 p-12 flex flex-col items-center justify-center text-slate-400">
          <span className="material-symbols-rounded text-6xl mb-4 text-slate-300">
            emoji_events
          </span>

          <p className="text-2xl font-medium text-slate-500">
            Sin resultados aún
          </p>
        </div>
      )}
    </div>
  );
}

export default Examenes;