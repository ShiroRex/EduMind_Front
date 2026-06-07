import React, { useState } from 'react';

function Registro({ onRegister, irALogin }) {
  const [formData, setFormData] = useState({ 
    nombre: '', 
    correo: '', 
    telefono: '', 
    password: '', 
    confirmarPassword: '' 
  });
  const [errores, setErrores] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validarYEnviar = async (e) => {
    e.preventDefault();
    setErrores('');

    const nombreLimpio = formData.nombre.trim();
    const correoLimpio = formData.correo.trim();
    const telLimpio = formData.telefono.trim();
    const passLimpio = formData.password.trim();
    const confirmLimpio = formData.confirmarPassword.trim();

    const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (!regexNombre.test(nombreLimpio) || nombreLimpio.length < 3) {
      setErrores('Ingresa un nombre válido (sin números ni símbolos).');
      return;
    }

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correoLimpio)) {
      setErrores('El formato del correo electrónico no es válido.');
      return;
    }

    const regexTel = /^\d{10}$/;
    if (!regexTel.test(telLimpio)) {
      setErrores('El número telefónico debe contener exactamente 10 dígitos numéricos.');
      return;
    }

    if (passLimpio.length < 8) {
      setErrores('Por seguridad, la contraseña debe tener al menos 8 caracteres.');
      return;
    }

    if (passLimpio !== confirmLimpio) {
      setErrores('Las contraseñas no coinciden. Verifica e intenta de nuevo.');
      return;
    }

    setCargando(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log("Datos listos:", { nombre: nombreLimpio, correo: correoLimpio, telefono: telLimpio, password: passLimpio });
      onRegister(); 
    } catch (error) {
      setErrores('Error al intentar registrar el usuario.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden min-h-[600px]">
        
        <div className="hidden md:block w-1/2 bg-slate-200 relative">
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1000&auto=format&fit=crop" 
            alt="Campus universitario" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-emerald-900/10 mix-blend-multiply"></div>
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center overflow-y-auto">
          <div className="mb-6 text-center">
            <h1 className="text-3xl font-bold text-emerald-800">Registro</h1>
          </div>

          {errores && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm font-medium text-center">
              {errores}
            </div>
          )}

          <form onSubmit={validarYEnviar} className="space-y-4">
            <div className="relative">
              <span className="material-symbols-rounded absolute left-4 top-3.5 text-slate-400 text-xl">person</span>
              <input 
                type="text" 
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Nombre completo" 
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-slate-700"
              />
            </div>

            <div className="relative">
              <span className="material-symbols-rounded absolute left-4 top-3.5 text-slate-400 text-xl">mail</span>
              <input 
                type="email" 
                name="correo"
                value={formData.correo}
                onChange={handleChange}
                placeholder="Correo electrónico" 
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-slate-700"
              />
            </div>

            <div className="relative">
              <span className="material-symbols-rounded absolute left-4 top-3.5 text-slate-400 text-xl">call</span>
              <input 
                type="tel" 
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                placeholder="Ej. 9981234567" 
                maxLength="10"
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-slate-700"
              />
            </div>

            <div className="relative">
              <span className="material-symbols-rounded absolute left-4 top-3.5 text-slate-400 text-xl">lock</span>
              <input 
                type="password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Contraseña" 
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-slate-700"
              />
            </div>

            <div className="relative">
              <span className="material-symbols-rounded absolute left-4 top-3.5 text-slate-400 text-xl">lock_reset</span>
              <input 
                type="password" 
                name="confirmarPassword"
                value={formData.confirmarPassword}
                onChange={handleChange}
                placeholder="Confirmar contraseña" 
                required
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-slate-700"
              />
            </div>

            <button 
              type="submit"
              disabled={cargando}
              className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-400 text-white font-medium py-3.5 rounded-xl transition-colors shadow-sm mt-2 flex justify-center items-center"
            >
              {cargando ? 'Procesando registro...' : 'Registrarse'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-600 text-sm">
              ¿Ya tienes una cuenta?{' '}
              <button onClick={irALogin} disabled={cargando} className="text-emerald-700 font-bold hover:underline">
                Iniciar sesión
              </button>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Registro;