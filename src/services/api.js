const API_URL = "http://127.0.0.1:8000";

export const apiService = {
  login: async (email, password) => {
    const res = await fetch(`${API_URL}/usuario/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo: email, contrasena: password }),
    });
    return res.json();
  },

  subirDocumento: async (archivo) => {
    const formData = new FormData();
    formData.append("file", archivo);
    const res = await fetch(`${API_URL}/documentos/subir`, {
      method: "POST",
      body: formData,
    });
    return await res.json();
  },

  enviarMensajeIA: async (pregunta, id_doc) => {
    const res = await fetch(`${API_URL}/ia/pregunta`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pregunta, id_documento: id_doc }),
    });
    
   
    if (!res.ok) throw new Error(`Error del servidor: ${res.status}`);
    
    return await res.json();
  },

  generarMaterial: async (id_doc, tipo) => {
    const res = await fetch(`${API_URL}/material/generar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id_documento: id_doc, tipo: tipo }),
    });
    return await res.json();
  },

  
  obtenerSalas: async () => {
    const res = await fetch(`${API_URL}/salas/`);
    if (!res.ok) throw new Error("Error al obtener las salas");
    return await res.json();
  },

  crearSala: async (datosSala) => {
    const res = await fetch(`${API_URL}/salas/crear`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datosSala),
    });
    if (!res.ok) throw new Error("Error al crear la sala");
    return await res.json();
  }
};