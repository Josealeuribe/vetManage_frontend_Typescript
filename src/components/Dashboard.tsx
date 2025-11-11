import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Home,
  Users,
  Truck,
  Package,
  ShoppingCart,
  FileText,
  CreditCard,
  Settings,
  Menu,
  ChevronLeft,
  ChevronRight,
  Bell,
  Search,
  ChevronDown,
  ChevronUp,
  LogOut,
  UserCog,
  Shield,
  Warehouse,
  TrendingUp,
  ArrowRightLeft,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import loginImage from '../assets/FondoLogin.jpg';
import vManageLogo from '../assets/VManage.png';
import gvmLogo from '../assets/GVMLogo.png';
import Clientes from './Clientes';
import Proveedores from './Proveedores';
import Existencias from './Existencias';
import Compras from './Compras';
import RemisionesCompra from './RemisionesCompra';
import Ordenes from './Ordenes';
import Remisiones from './Remisiones';
import PagosAbonos from './PagosAbonos';
import Usuarios from './Usuarios';
import Roles from './Roles';
import Bodegas from './Bodegas';

interface DashboardProps {
  onLogout: () => void;
  currentUser: any;
}

// Datos de ejemplo para las gráficas
const salesData = [
  { name: 'Ene', ventas: 4000, compras: 2400 },
  { name: 'Feb', ventas: 3000, compras: 1398 },
  { name: 'Mar', ventas: 2000, compras: 9800 },
  { name: 'Abr', ventas: 2780, compras: 3908 },
  { name: 'May', ventas: 1890, compras: 4800 },
  { name: 'Jun', ventas: 2390, compras: 3800 },
  { name: 'Jul', ventas: 3490, compras: 4300 },
];

const inventoryData = [
  { name: 'Producto A', stock: 120 },
  { name: 'Producto B', stock: 98 },
  { name: 'Producto C', stock: 86 },
  { name: 'Producto D', stock: 67 },
  { name: 'Producto E', stock: 54 },
];

const revenueData = [
  { name: 'Ene', ingresos: 24000 },
  { name: 'Feb', ingresos: 32000 },
  { name: 'Mar', ingresos: 28000 },
  { name: 'Abr', ingresos: 35000 },
  { name: 'May', ingresos: 29000 },
  { name: 'Jun', ingresos: 41000 },
  { name: 'Jul', ingresos: 38000 },
];

const menuItems = [
  { id: 'dashboard', name: 'Dashboard', icon: Home },
  { id: 'clientes', name: 'Clientes', icon: Users },
  { id: 'proveedores', name: 'Proveedores', icon: Truck },
  { id: 'existencias', name: 'Existencias', icon: Package },
  { id: 'compras', name: 'Compras', icon: ShoppingCart },
  { id: 'ordenes', name: 'Ordenes', icon: FileText },
  { id: 'pagos', name: 'Pagos y Abonos', icon: CreditCard },
  { id: 'administracion', name: 'Administración', icon: Settings },
];

// Función para obtener los menús disponibles según el rol
const getAvailableMenus = (rol: string) => {
  switch (rol) {
    case 'Administrador':
      return menuItems; // Acceso a todo
    case 'Vendedor':
      return menuItems.filter(item => 
        ['dashboard', 'clientes', 'proveedores', 'existencias', 'compras', 'ordenes', 'pagos'].includes(item.id)
      );
    case 'Aux. Administrativo':
      return menuItems.filter(item => 
        ['dashboard', 'clientes', 'proveedores', 'existencias', 'compras', 'ordenes', 'pagos'].includes(item.id)
      );
    case 'Aux. Logistico':
      return menuItems.filter(item => 
        ['dashboard', 'existencias', 'ordenes'].includes(item.id)
      );
    case 'Conductor':
      return menuItems.filter(item => 
        ['ordenes'].includes(item.id)
      );
    default:
      return menuItems;
  }
};

// Función para verificar si el usuario tiene permiso de escritura
const hasWritePermission = (rol: string, section: string) => {
  // Administrador tiene permiso completo
  if (rol === 'Administrador') return true;
  
  // Aux. Administrativo tiene permiso completo excepto en Administración
  if (rol === 'Aux. Administrativo' && section !== 'administracion') return true;
  
  // Vendedor tiene permiso completo excepto en Pagos (solo lectura) y Administración
  if (rol === 'Vendedor' && !['pagos', 'remisiones', 'administracion'].includes(section)) return true;
  
  // Aux. Logistico y Conductor solo tienen permisos de lectura
  return false;
};

export default function Dashboard({ onLogout, currentUser }: DashboardProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [clientesExpanded, setClientesExpanded] = useState(false);
  const [proveedoresExpanded, setProveedoresExpanded] = useState(false);
  const [existenciasExpanded, setExistenciasExpanded] = useState(false);
  const [comprasExpanded, setComprasExpanded] = useState(false);
  const [remisionesCompraExpanded, setRemisionesCompraExpanded] = useState(false);
  const [ordenesExpanded, setOrdenesExpanded] = useState(false);
  const [remisionesOrdenExpanded, setRemisionesOrdenExpanded] = useState(false);
  const [pagosExpanded, setPagosExpanded] = useState(false);
  const [administracionExpanded, setAdministracionExpanded] = useState(false);
  const [triggerCreateCliente, setTriggerCreateCliente] = useState(0);
  const [triggerCreateProveedor, setTriggerCreateProveedor] = useState(0);
  const [triggerCreateCompra, setTriggerCreateCompra] = useState(0);
  const [triggerCreateRemisionCompra, setTriggerCreateRemisionCompra] = useState(0);
  const [triggerCreateOrden, setTriggerCreateOrden] = useState(0);
  const [triggerCreateRemision, setTriggerCreateRemision] = useState(0);
  const [triggerCreateProducto, setTriggerCreateProducto] = useState(0);
  const [triggerCreateExistencia, setTriggerCreateExistencia] = useState(0);
  const [triggerTrasladarProducto, setTriggerTrasladarProducto] = useState(0);
  const [triggerCreatePago, setTriggerCreatePago] = useState(0);

  // Función para colapsar todos los desplegables
  const collapseAllMenus = () => {
    setClientesExpanded(false);
    setProveedoresExpanded(false);
    setExistenciasExpanded(false);
    setComprasExpanded(false);
    setRemisionesCompraExpanded(false);
    setOrdenesExpanded(false);
    setRemisionesOrdenExpanded(false);
    setPagosExpanded(false);
    setAdministracionExpanded(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className={`fixed lg:sticky top-0 left-0 h-screen bg-gradient-to-b from-emerald-50 via-green-50 to-emerald-100 border-r border-emerald-200 text-gray-700 transition-all duration-300 z-40 shadow-sm flex-shrink-0 ${
          isSidebarOpen ? 'w-64' : 'w-20'
        } ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex items-center justify-center"
            >
              {isSidebarOpen ? (
                <motion.img 
                  key="full-logo"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  src={vManageLogo} 
                  alt="VManage" 
                  className="h-16 w-auto" 
                />
              ) : (
                <motion.img 
                  key="small-logo"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  src={vManageLogoSmall} 
                  alt="V" 
                  className="h-14 w-auto" 
                />
              )}
            </motion.div>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 overflow-y-auto py-4 px-2">
            {getAvailableMenus(currentUser.rol).map((item) => {
              const Icon = item.icon;
              const isClientesMenu = item.id === 'clientes';
              const isProveedoresMenu = item.id === 'proveedores';
              const isExistenciasMenu = item.id === 'existencias';
              const isComprasMenu = item.id === 'compras';
              const isOrdenesMenu = item.id === 'ordenes';
              const isAdministracionMenu = item.id === 'administracion';
              const isPagosMenu = item.id === 'pagos';
              
              const hasSubmenu = isClientesMenu || isProveedoresMenu || isExistenciasMenu || isComprasMenu || isOrdenesMenu || isAdministracionMenu || isPagosMenu;
              
              const isActive = activeSection === item.id || 
                              (item.id === 'administracion' && (activeSection === 'usuarios' || activeSection === 'roles' || activeSection === 'bodegas'));

              return (
                <div key={item.id}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      if (isClientesMenu) {
                        if (clientesExpanded) {
                          setClientesExpanded(false);
                        } else {
                          collapseAllMenus();
                          setClientesExpanded(true);
                        }
                        setActiveSection(item.id);
                      } else if (isProveedoresMenu) {
                        if (proveedoresExpanded) {
                          setProveedoresExpanded(false);
                        } else {
                          collapseAllMenus();
                          setProveedoresExpanded(true);
                        }
                        setActiveSection(item.id);
                      } else if (isExistenciasMenu) {
                        if (existenciasExpanded) {
                          setExistenciasExpanded(false);
                        } else {
                          collapseAllMenus();
                          setExistenciasExpanded(true);
                        }
                        setActiveSection(item.id);
                      } else if (isComprasMenu) {
                        if (comprasExpanded) {
                          setComprasExpanded(false);
                        } else {
                          collapseAllMenus();
                          setComprasExpanded(true);
                        }
                        setActiveSection(item.id);
                      } else if (isOrdenesMenu) {
                        if (ordenesExpanded) {
                          setOrdenesExpanded(false);
                        } else {
                          collapseAllMenus();
                          setOrdenesExpanded(true);
                        }
                        setActiveSection(item.id);
                      } else if (isPagosMenu) {
                        if (pagosExpanded) {
                          setPagosExpanded(false);
                        } else {
                          collapseAllMenus();
                          setPagosExpanded(true);
                        }
                        setActiveSection(item.id);
                      } else if (isAdministracionMenu) {
                        if (administracionExpanded) {
                          setAdministracionExpanded(false);
                        } else {
                          collapseAllMenus();
                          setAdministracionExpanded(true);
                        }
                      } else {
                        collapseAllMenus();
                        setActiveSection(item.id);
                      }
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg mb-1 transition-all duration-200 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-gray-700 hover:bg-emerald-200 hover:text-gray-900'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon size={20} className="flex-shrink-0" />
                      {isSidebarOpen && (
                        <span className="text-sm truncate">{item.name}</span>
                      )}
                    </div>
                    {isSidebarOpen && hasSubmenu && (
                      <motion.div
                        animate={{ 
                          rotate: (isClientesMenu && clientesExpanded) || 
                                 (isProveedoresMenu && proveedoresExpanded) || 
                                 (isExistenciasMenu && existenciasExpanded) || 
                                 (isComprasMenu && comprasExpanded) || 
                                 (isOrdenesMenu && ordenesExpanded) || 
                                 (isPagosMenu && pagosExpanded) ||
                                 (isAdministracionMenu && administracionExpanded) ? 180 : 0 
                        }}
                        transition={{ duration: 0.2 }}
                        className="flex-shrink-0"
                      >
                        <ChevronDown size={16} />
                      </motion.div>
                    )}
                  </motion.button>

                  {/* Submenu de Clientes */}
                  {isClientesMenu && isSidebarOpen && (
                    <AnimatePresence>
                      {clientesExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div 
                            onClick={() => {
                              setActiveSection('clientes');
                              setTriggerCreateCliente(prev => prev + 1);
                            }}
                            className="px-4 py-2 rounded-lg mb-1 ml-4 text-sm text-gray-600 hover:bg-emerald-100 hover:text-gray-900 cursor-pointer flex items-center gap-3"
                          >
                            <Users size={16} className="flex-shrink-0" />
                            <span className="truncate">Crear Cliente</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}

                  {/* Submenu de Proveedores */}
                  {isProveedoresMenu && isSidebarOpen && (
                    <AnimatePresence>
                      {proveedoresExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div 
                            onClick={() => {
                              setActiveSection('proveedores');
                              setTriggerCreateProveedor(prev => prev + 1);
                            }}
                            className="px-4 py-2 rounded-lg mb-1 ml-4 text-sm text-gray-600 hover:bg-emerald-100 hover:text-gray-900 cursor-pointer flex items-center gap-3"
                          >
                            <Truck size={16} className="flex-shrink-0" />
                            <span className="truncate">Crear Proveedor</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}

                  {/* Submenu de Existencias */}
                  {isExistenciasMenu && isSidebarOpen && (
                    <AnimatePresence>
                      {existenciasExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div 
                            onClick={() => {
                              setActiveSection('existencias');
                              setTriggerCreateProducto(prev => prev + 1);
                            }}
                            className="px-4 py-2 rounded-lg mb-1 ml-4 text-sm text-gray-600 hover:bg-emerald-100 hover:text-gray-900 cursor-pointer flex items-center gap-3"
                          >
                            <Package size={16} className="flex-shrink-0" />
                            <span className="truncate">Crear Producto</span>
                          </div>
                          <div 
                            onClick={() => {
                              setActiveSection('existencias');
                              setTriggerCreateExistencia(prev => prev + 1);
                            }}
                            className="px-4 py-2 rounded-lg mb-1 ml-4 text-sm text-gray-600 hover:bg-emerald-100 hover:text-gray-900 cursor-pointer flex items-center gap-3"
                          >
                            <TrendingUp size={16} className="flex-shrink-0" />
                            <span className="truncate">Crear Existencia</span>
                          </div>
                          <div 
                            onClick={() => {
                              setActiveSection('existencias');
                              setTriggerTrasladarProducto(prev => prev + 1);
                            }}
                            className="px-4 py-2 rounded-lg mb-1 ml-4 text-sm text-gray-600 hover:bg-emerald-100 hover:text-gray-900 cursor-pointer flex items-center gap-3"
                          >
                            <ArrowRightLeft size={16} className="flex-shrink-0" />
                            <span className="truncate">Trasladar Producto</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}

                  {/* Submenu de Compras */}
                  {isComprasMenu && isSidebarOpen && (
                    <AnimatePresence>
                      {comprasExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div 
                            onClick={() => {
                              setActiveSection('compras');
                              setTimeout(() => {
                                setTriggerCreateCompra(prev => prev + 1);
                              }, 0);
                            }}
                            className="px-4 py-2 rounded-lg mb-1 ml-4 text-sm text-gray-600 hover:bg-emerald-100 hover:text-gray-900 cursor-pointer flex items-center gap-3"
                          >
                            <ShoppingCart size={16} className="flex-shrink-0" />
                            <span className="truncate">Crear Compra</span>
                          </div>
                          
                          {/* Desplegable de Remisiones de Compra */}
                          <div>
                            <div 
                              onClick={() => setRemisionesCompraExpanded(!remisionesCompraExpanded)}
                              className="px-4 py-2 rounded-lg mb-1 ml-4 text-sm text-gray-600 hover:bg-emerald-100 hover:text-gray-900 cursor-pointer flex items-center justify-between gap-3"
                            >
                              <div className="flex items-center gap-3">
                                <FileText size={16} className="flex-shrink-0" />
                                <span className="truncate">Remisiones</span>
                              </div>
                              <motion.div
                                animate={{ rotate: remisionesCompraExpanded ? 180 : 0 }}
                                transition={{ duration: 0.2 }}
                                className="flex-shrink-0"
                              >
                                <ChevronDown size={14} />
                              </motion.div>
                            </div>
                            
                            <AnimatePresence>
                              {remisionesCompraExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden"
                                >
                                  <div 
                                    onClick={() => {
                                      setActiveSection('remisionescompra');
                                      setTimeout(() => {
                                        setTriggerCreateRemisionCompra(prev => prev + 1);
                                      }, 0);
                                    }}
                                    className="px-4 py-2 rounded-lg mb-1 ml-8 text-sm text-gray-600 hover:bg-emerald-100 hover:text-gray-900 cursor-pointer flex items-center gap-3"
                                  >
                                    <FileText size={14} className="flex-shrink-0" />
                                    <span className="truncate">Crear Remisión de Compra</span>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}

                  {/* Submenu de Ordenes */}
                  {isOrdenesMenu && isSidebarOpen && (
                    <AnimatePresence>
                      {ordenesExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div 
                            onClick={() => {
                              setActiveSection('ordenes');
                              setTimeout(() => {
                                setTriggerCreateOrden(prev => prev + 1);
                              }, 0);
                            }}
                            className="px-4 py-2 rounded-lg mb-1 ml-4 text-sm text-gray-600 hover:bg-emerald-100 hover:text-gray-900 cursor-pointer flex items-center gap-3"
                          >
                            <FileText size={16} className="flex-shrink-0" />
                            <span className="truncate">Crear Orden</span>
                          </div>
                          
                          {/* Desplegable de Remisiones de Orden */}
                          <div>
                            <div 
                              onClick={() => setRemisionesOrdenExpanded(!remisionesOrdenExpanded)}
                              className="px-4 py-2 rounded-lg mb-1 ml-4 text-sm text-gray-600 hover:bg-emerald-100 hover:text-gray-900 cursor-pointer flex items-center justify-between gap-3"
                            >
                              <div className="flex items-center gap-3">
                                <FileText size={16} className="flex-shrink-0" />
                                <span className="truncate">Remisiones</span>
                              </div>
                              <motion.div
                                animate={{ rotate: remisionesOrdenExpanded ? 180 : 0 }}
                                transition={{ duration: 0.2 }}
                                className="flex-shrink-0"
                              >
                                <ChevronDown size={14} />
                              </motion.div>
                            </div>
                            
                            <AnimatePresence>
                              {remisionesOrdenExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden"
                                >
                                  <div 
                                    onClick={() => {
                                      setActiveSection('remisiones');
                                      setTimeout(() => {
                                        setTriggerCreateRemision(prev => prev + 1);
                                      }, 0);
                                    }}
                                    className="px-4 py-2 rounded-lg mb-1 ml-8 text-sm text-gray-600 hover:bg-emerald-100 hover:text-gray-900 cursor-pointer flex items-center gap-3"
                                  >
                                    <FileText size={14} className="flex-shrink-0" />
                                    <span className="truncate">Crear Remisión de Orden</span>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}

                  {/* Submenu de Pagos y Abonos */}
                  {isPagosMenu && isSidebarOpen && (
                    <AnimatePresence>
                      {pagosExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div 
                            onClick={() => {
                              setActiveSection('pagos');
                              setTriggerCreatePago(prev => prev + 1);
                            }}
                            className="px-4 py-2 rounded-lg mb-1 ml-4 text-sm text-gray-600 hover:bg-emerald-100 hover:text-gray-900 cursor-pointer flex items-center gap-3"
                          >
                            <CreditCard size={16} className="flex-shrink-0" />
                            <span className="truncate">Crear Factura</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}

                  {/* Submenu de Administración */}
                  {isAdministracionMenu && (
                    <AnimatePresence>
                      {administracionExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => {
                              setActiveSection('usuarios');
                              setIsMobileMenuOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg mb-1 ${
                              isSidebarOpen ? 'ml-4' : ''
                            } text-sm transition-all duration-200 ${
                              activeSection === 'usuarios'
                                ? 'bg-blue-500 text-white shadow-sm'
                                : 'text-gray-600 hover:bg-emerald-100 hover:text-gray-900'
                            }`}
                            title={!isSidebarOpen ? 'Usuarios' : ''}
                          >
                            <UserCog size={16} className="flex-shrink-0" />
                            {isSidebarOpen && <span className="truncate">Usuarios</span>}
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => {
                              setActiveSection('roles');
                              setIsMobileMenuOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg mb-1 ${
                              isSidebarOpen ? 'ml-4' : ''
                            } text-sm transition-all duration-200 ${
                              activeSection === 'roles'
                                ? 'bg-blue-500 text-white shadow-sm'
                                : 'text-gray-600 hover:bg-emerald-100 hover:text-gray-900'
                            }`}
                            title={!isSidebarOpen ? 'Roles' : ''}
                          >
                            <Shield size={16} className="flex-shrink-0" />
                            {isSidebarOpen && <span className="truncate">Roles</span>}
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => {
                              setActiveSection('bodegas');
                              setIsMobileMenuOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg mb-1 ${
                              isSidebarOpen ? 'ml-4' : ''
                            } text-sm transition-all duration-200 ${
                              activeSection === 'bodegas'
                                ? 'bg-blue-500 text-white shadow-sm'
                                : 'text-gray-600 hover:bg-emerald-100 hover:text-gray-900'
                            }`}
                            title={!isSidebarOpen ? 'Bodegas' : ''}
                          >
                            <Warehouse size={16} className="flex-shrink-0" />
                            {isSidebarOpen && <span className="truncate">Bodegas</span>}
                          </motion.button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Logo GVM */}
          <div className="p-4">
            <div className="flex items-center justify-center">
              {isSidebarOpen ? (
                <img src={gvmLogo} alt="GVM" className="h-14 w-auto opacity-70" />
              ) : (
                <img src={gvmLogo} alt="GVM" className="h-8 w-auto opacity-70" />
              )}
            </div>
          </div>
        </div>

      </motion.aside>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-blue-600 border-b border-blue-700 shadow-md">
          <div className="flex items-center justify-between pl-1 pr-2 lg:pl-2 lg:pr-8 py-2.5">
            <div className="flex items-center">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-blue-700 rounded-lg transition-colors text-white"
              >
                <Menu size={22} />
              </button>
              
              {/* Desktop Sidebar Toggle Button */}
              <motion.button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden lg:flex p-2 hover:bg-blue-700 rounded-lg transition-colors text-white"
                title={isSidebarOpen ? 'Contraer menú' : 'Expandir menú'}
              >
                <Menu size={22} />
              </motion.button>
            </div>

            <div className="flex items-center gap-3">
              {/* Notifications */}
              <button className="relative p-2 hover:bg-blue-700 rounded-lg transition-colors text-white">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-yellow-400 rounded-full shadow-sm" />
              </button>

              {/* User Menu */}
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-white text-blue-600 text-sm">
                    {currentUser?.nombre.charAt(0)}{currentUser?.apellido.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block text-white">
                  <p className="text-sm">{currentUser?.nombre} {currentUser?.apellido}</p>
                  <p className="text-xs text-blue-100">{currentUser?.rol}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onLogout}
                  className="text-white hover:bg-blue-700 hover:text-white h-9 w-9"
                  title="Cerrar sesión"
                >
                  <LogOut size={18} />
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-4 lg:p-8">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeSection === 'dashboard' && (
              <div className="space-y-6">
                <div>
                  <h1 className="mb-2">Dashboard</h1>
                  <p className="text-gray-600">
                    Bienvenido al panel de control de VManage
                  </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <StatsCard
                    title="Total Ventas"
                    value="$48,574"
                    change="+12.5%"
                    isPositive={true}
                    color="blue"
                  />
                  <StatsCard
                    title="Clientes"
                    value="1,234"
                    change="+8.2%"
                    isPositive={true}
                    color="green"
                  />
                  <StatsCard
                    title="Órdenes"
                    value="567"
                    change="-3.1%"
                    isPositive={false}
                    color="orange"
                  />
                  <StatsCard
                    title="Productos"
                    value="892"
                    change="+15.3%"
                    isPositive={true}
                    color="purple"
                  />
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Ventas vs Compras */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="mb-4">Ventas vs Compras</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="ventas"
                          stroke="#3b82f6"
                          strokeWidth={2}
                        />
                        <Line
                          type="monotone"
                          dataKey="compras"
                          stroke="#10b981"
                          strokeWidth={2}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Inventario */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="mb-4">Stock de Inventario</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={inventoryData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="stock" fill="#8b5cf6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Revenue Chart */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h3 className="mb-4">Ingresos Mensuales</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="ingresos"
                        stroke="#3b82f6"
                        fillOpacity={1}
                        fill="url(#colorIngresos)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Other Sections */}
            {activeSection === 'clientes' && <Clientes triggerCreate={triggerCreateCliente} />}
            {activeSection === 'proveedores' && <Proveedores triggerCreate={triggerCreateProveedor} />}
            {activeSection === 'existencias' && <Existencias triggerCreateProducto={triggerCreateProducto} triggerCreateExistencia={triggerCreateExistencia} triggerTrasladarProducto={triggerTrasladarProducto} />}
            {activeSection === 'compras' && <Compras triggerCreate={triggerCreateCompra} triggerCreateRemision={triggerCreateRemisionCompra} />}
            {activeSection === 'remisionescompra' && <RemisionesCompra />}
            {activeSection === 'ordenes' && <Ordenes currentUser={currentUser} triggerCreate={triggerCreateOrden} />}
            {activeSection === 'remisiones' && <Remisiones currentUser={currentUser} triggerCreate={triggerCreateRemision} />}
            {activeSection === 'pagos' && <PagosAbonos currentUser={currentUser} triggerCreate={triggerCreatePago} />}
            {activeSection === 'usuarios' && <Usuarios />}
            {activeSection === 'roles' && <Roles />}
            {activeSection === 'bodegas' && <Bodegas />}
            
            {activeSection !== 'dashboard' && activeSection !== 'clientes' && activeSection !== 'proveedores' && activeSection !== 'existencias' && activeSection !== 'compras' && activeSection !== 'remisionescompra' && activeSection !== 'ordenes' && activeSection !== 'remisiones' && activeSection !== 'pagos' && activeSection !== 'usuarios' && activeSection !== 'roles' && activeSection !== 'bodegas' && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
                <div className="max-w-md mx-auto">
                  {menuItems.find((item) => item.id === activeSection) && (
                    <>
                      {(() => {
                        const Icon = menuItems.find((item) => item.id === activeSection)!.icon;
                        return <Icon size={64} className="mx-auto mb-4 text-gray-400" />;
                      })()}
                      <h2 className="mb-2">
                        {menuItems.find((item) => item.id === activeSection)?.name}
                      </h2>
                      <p className="text-gray-600">
                        Este módulo está en construcción. Aquí podrás gestionar{' '}
                        {menuItems.find((item) => item.id === activeSection)?.name.toLowerCase()}.
                      </p>
                    </>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

// Stats Card Component
interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  color: 'blue' | 'green' | 'orange' | 'purple';
}

function StatsCard({ title, value, change, isPositive, color }: StatsCardProps) {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    orange: 'from-orange-500 to-orange-600',
    purple: 'from-purple-500 to-purple-600',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 relative overflow-hidden"
    >
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${colorClasses[color]} opacity-10 rounded-full -translate-y-1/2 translate-x-1/2`} />
      <div className="relative">
        <p className="text-sm text-gray-600 mb-1">{title}</p>
        <p className="text-gray-900 mb-2">{value}</p>
        <span
          className={`text-sm ${
            isPositive ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {change}
        </span>
      </div>
    </motion.div>
  );
}