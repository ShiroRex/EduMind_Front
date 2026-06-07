import React, { useState } from 'react';

function Login({ onLogin, irARegistro }) {
  const [formData, setFormData] = useState({ correo: '', password: '' });
  const [errores, setErrores] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validarYEnviar = async (e) => {
    e.preventDefault();
    setErrores('');
    
    const correoLimpio = formData.correo.trim();
    const passLimpio = formData.password.trim();

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correoLimpio)) {
      setErrores('El formato del correo electrónico no es válido.');
      return;
    }
    if (passLimpio.length < 6) {
      setErrores('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setCargando(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log("Datos seguros listos para FastAPI:", { correo: correoLimpio, password: passLimpio });
      onLogin(); 
    } catch (error) {
      setErrores('Error al conectar con el servidor.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] flex items-center justify-center p-4">
      
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden min-h-[550px]">
        
        <div className="w-full md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-emerald-800">Iniciar Sesión</h1>
          </div>

          {errores && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm font-medium text-center">
              {errores}
            </div>
          )}

          <form onSubmit={validarYEnviar} className="space-y-5">
            <div className="relative">
              <span className="material-symbols-rounded absolute left-4 top-3.5 text-slate-400 text-xl">mail</span>
              <input 
                type="email" 
                name="correo"
                value={formData.correo}
                onChange={handleChange}
                placeholder="Correo electrónico" 
                required
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-slate-700"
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
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all text-slate-700"
              />
            </div>

            <button 
              type="submit"
              disabled={cargando}
              className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-400 text-white font-medium py-3.5 rounded-xl transition-colors shadow-sm mt-4 flex justify-center items-center"
            >
              {cargando ? 'Verificando credenciales...' : 'Iniciar Sesión'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-600 text-sm">
              ¿No tienes una cuenta?{' '}
              <button onClick={irARegistro} disabled={cargando} className="text-emerald-700 font-bold hover:underline">
                Regístrate ahora
              </button>
            </p>
          </div>
        </div>

        <div className="hidden md:block w-1/2 bg-slate-200 relative">
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop" 
            alt="Estudiantes universitarios" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-emerald-900/20 mix-blend-multiply"></div>
        </div>

      </div>
    </div>
  );
}

export default Login;