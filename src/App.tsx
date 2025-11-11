import { useState, useRef, useEffect } from 'react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { toast, Toaster } from 'sonner';
import loginImage from './assets/FondoLogin.jpg';
import vManageLogo from './assets/VManage.png';
import gvmLogo from './assets/GVMLogo.png';
import { Eye, EyeOff, User, Lock, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import Dashboard from './components/Dashboard';
import { usuariosData } from './components/Usuarios';

export default function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [errors, setErrors] = useState({ username: '', password: '' });
  const [touched, setTouched] = useState({ username: false, password: false });
  const usernameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Auto-focus en el campo de usuario al cargar
    usernameRef.current?.focus();
  }, []);

  const validateUsername = (value: string) => {
    if (!value.trim()) {
      return 'El usuario es requerido';
    }
    return '';
  };

  const validatePassword = (value: string) => {
    if (!value.trim()) {
      return 'La contraseña es requerida';
    }
    if (value.length < 4) {
      return 'Mínimo 4 caracteres';
    }
    return '';
  };

  const handleUsernameChange = (value: string) => {
    setUsername(value);
    if (touched.username) {
      setErrors({ ...errors, username: validateUsername(value) });
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (touched.password) {
      setErrors({ ...errors, password: validatePassword(value) });
    }
  };

  const handleUsernameBlur = () => {
    setTouched({ ...touched, username: true });
    setErrors({ ...errors, username: validateUsername(username) });
  };

  const handlePasswordBlur = () => {
    setTouched({ ...touched, password: true });
    setErrors({ ...errors, password: validatePassword(password) });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Marcar todos como tocados
    setTouched({ username: true, password: true });
    
    const usernameError = validateUsername(username);
    const passwordError = validatePassword(password);
    
    setErrors({ username: usernameError, password: passwordError });
    
    if (usernameError || passwordError) {
      toast.error('Por favor corrige los errores');
      return;
    }

    // Validación contra usuarios registrados
    setIsLoading(true);
    
    setTimeout(() => {
      // Buscar el usuario por email
      const usuario = usuariosData.find(u => u.email.toLowerCase() === username.toLowerCase());
      
      // Verificar si el usuario existe
      if (!usuario) {
        setIsLoading(false);
        toast.error('Usuario no existente');
        return;
      }
      
      // Verificar si el usuario está activo
      if (!usuario.estado) {
        setIsLoading(false);
        toast.error('Usuario deshabilitado. Contacte al administrador');
        return;
      }
      
      // Verificar la contraseña
      if (password !== usuario.password) {
        setIsLoading(false);
        toast.error('Contraseña incorrecta');
        return;
      }
      
      // Login exitoso
      setIsLoading(false);
      toast.success(`¡Bienvenido ${usuario.nombre} ${usuario.apellido}!`);
      setIsLoggedIn(true);
      setCurrentUser(usuario);
    }, 1500);
  };

  const handleForgotPassword = () => {
    if (!username.trim()) {
      toast.info('Ingresa tu usuario para recuperar tu contraseña');
      return;
    }
    toast.success('Se ha enviado un link de recuperación a tu correo');
  };

  if (isLoggedIn) {
    return <Dashboard onLogout={() => setIsLoggedIn(false)} currentUser={currentUser} />;
  }

  return (
    <>
      <Toaster richColors />
      <div className="min-h-screen flex">
        {/* Lado Izquierdo - Imagen (50% temporal) */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="hidden md:flex md:w-[50%] relative overflow-hidden"
        >
          <img 
            src={loginImage} 
            alt="Login" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/5" />
        </motion.div>

        {/* Lado Derecho - Formulario (50% temporal) */}
        <div className="w-full md:w-[50%] flex items-center justify-center p-8 bg-gradient-to-br from-white via-blue-50/20 to-green-50/20 relative overflow-hidden">
          {/* Decorative background circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-100/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          <motion.div 
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full max-w-md relative z-10"
          >
            {/* Logo VManage */}
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-12 text-center"
            >
              <VManageLogo />
            </motion.div>

            {/* Formulario Card */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-gray-100"
            >
              <form onSubmit={handleLogin} className="space-y-6">
              {/* Campo Usuario */}
              <div className="space-y-2">
                <Label htmlFor="username">Usuario:</Label>
                <div className="relative">
                  <User className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
                    errors.username && touched.username ? 'text-red-500' : 'text-gray-400'
                  }`} size={20} />
                  <Input
                    ref={usernameRef}
                    id="username"
                    type="text"
                    placeholder="Ingrese su usuario"
                    value={username}
                    onChange={(e) => handleUsernameChange(e.target.value)}
                    onBlur={handleUsernameBlur}
                    disabled={isLoading}
                    className={`h-11 pl-10 transition-all duration-200 ${
                      errors.username && touched.username 
                        ? 'border-red-500 focus-visible:ring-red-500' 
                        : touched.username && !errors.username 
                        ? 'border-green-500 focus-visible:ring-green-500' 
                        : ''
                    }`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        document.getElementById('password')?.focus();
                      }
                    }}
                  />
                </div>
                {errors.username && touched.username && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-red-500"
                  >
                    {errors.username}
                  </motion.p>
                )}
              </div>

              {/* Campo Contraseña */}
              <div className="space-y-2">
                <Label htmlFor="password">Contraseña:</Label>
                <div className="relative">
                  <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
                    errors.password && touched.password ? 'text-red-500' : 'text-gray-400'
                  }`} size={20} />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Ingrese su contraseña"
                    value={password}
                    onChange={(e) => handlePasswordChange(e.target.value)}
                    onBlur={handlePasswordBlur}
                    disabled={isLoading}
                    className={`h-11 pl-10 pr-10 transition-all duration-200 ${
                      errors.password && touched.password 
                        ? 'border-red-500 focus-visible:ring-red-500' 
                        : touched.password && !errors.password 
                        ? 'border-green-500 focus-visible:ring-green-500' 
                        : ''
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && touched.password && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-red-500"
                  >
                    {errors.password}
                  </motion.p>
                )}
              </div>

              {/* Olvidé mi contraseña */}
              <div className="text-right">
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-sm text-blue-600 hover:text-blue-800 hover:underline transition-all duration-200"
                  disabled={isLoading}
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>

              {/* Botón Iniciar Sesión */}
              <Button
                type="submit"
                className="w-full h-11 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="animate-spin" size={20} />
                    Iniciando sesión...
                  </span>
                ) : (
                  'Iniciar sesión'
                )}
              </Button>
            </form>
            </motion.div>

            {/* Logo GVM */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-12 text-center"
            >
              <GVMLogo />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </>
  );
}

// Logo VManage Component
function VManageLogo() {
  return (
    <div className="inline-flex items-center justify-center">
      <img 
        src={vManageLogo} 
        alt="VManage" 
        className="h-24 w-auto"
      />
    </div>
  );
}

// Logo GVM Component
function GVMLogo() {
  return (
    <div className="inline-flex items-center justify-center">
      <img 
        src={gvmLogo} 
        alt="GVM" 
        className="h-20 w-auto"
      />
    </div>
  );
}