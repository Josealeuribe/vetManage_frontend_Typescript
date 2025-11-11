import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Plus, Edit, Power, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { toast } from 'sonner';
import { Textarea } from './ui/textarea';

// Tipos
interface PermisoModulo {
  [accion: string]: boolean;
}

interface Permisos {
  [modulo: string]: PermisoModulo;
}

interface Rol {
  id: number;
  nombre: string;
  descripcion: string;
  estado: 'activo' | 'inactivo';
  permisos: Permisos;
}

// Módulos del sistema con sus acciones específicas
const MODULOS = [
  { 
    id: 'dashboard', 
    nombre: 'Dashboard', 
    descripcion: 'Panel de control y estadísticas',
    acciones: [] // Solo visualización
  },
  { 
    id: 'clientes', 
    nombre: 'Clientes', 
    descripcion: 'Gestión de clientes',
    acciones: ['crear', 'editar', 'eliminar']
  },
  { 
    id: 'proveedores', 
    nombre: 'Proveedores', 
    descripcion: 'Gestión de proveedores',
    acciones: ['crear', 'editar', 'eliminar']
  },
  { 
    id: 'existencias', 
    nombre: 'Existencias', 
    descripcion: 'Inventario y productos',
    acciones: ['crearProducto', 'crearExistencia', 'trasladarProducto', 'darDeBajaProducto']
  },
  { 
    id: 'compras', 
    nombre: 'Compras', 
    descripcion: 'Órdenes de compra',
    acciones: ['crearCompra', 'crearRemision']
  },
  { 
    id: 'ordenes', 
    nombre: 'Órdenes', 
    descripcion: 'Órdenes de venta',
    acciones: ['crear', 'editar', 'eliminar']
  },
  { 
    id: 'remisiones', 
    nombre: 'Remisiones', 
    descripcion: 'Remisiones de entrega',
    acciones: ['crear', 'editar', 'eliminar']
  },
  { 
    id: 'pagos', 
    nombre: 'Pagos y Abonos', 
    descripcion: 'Gestión de pagos',
    acciones: ['crearFactura', 'editar', 'eliminar']
  },
  { 
    id: 'usuarios', 
    nombre: 'Usuarios', 
    descripcion: 'Administración de usuarios',
    acciones: ['crear', 'editar', 'eliminar', 'inhabilitar']
  },
  { 
    id: 'roles', 
    nombre: 'Roles', 
    descripcion: 'Administración de roles',
    acciones: ['crear', 'editar', 'inhabilitar'] // Sin eliminar
  },
  { 
    id: 'bodegas', 
    nombre: 'Bodegas', 
    descripcion: 'Administración de bodegas',
    acciones: ['crear', 'editar', 'eliminar']
  },
];

// Etiquetas legibles para las acciones
const ETIQUETAS_ACCIONES: { [key: string]: string } = {
  'crear': 'Crear',
  'editar': 'Editar',
  'eliminar': 'Eliminar',
  'inhabilitar': 'Inhabilitar',
  'crearProducto': 'Crear Producto',
  'crearExistencia': 'Crear Existencia',
  'trasladarProducto': 'Trasladar Producto',
  'darDeBajaProducto': 'Dar de Baja Producto',
  'crearCompra': 'Crear Compra',
  'crearRemision': 'Crear Remisión',
  'crearFactura': 'Crear Factura',
};

// Permisos por defecto (todos desactivados)
const PERMISOS_DEFAULT: Permisos = MODULOS.reduce((acc, modulo) => {
  acc[modulo.id] = modulo.acciones.reduce((accAcciones, accion) => {
    accAcciones[accion] = false;
    return accAcciones;
  }, {} as PermisoModulo);
  return acc;
}, {} as Permisos);

// Datos de roles
const rolesData: Rol[] = [
  {
    id: 1,
    nombre: 'Administrador',
    descripcion: 'Acceso completo al sistema',
    estado: 'activo',
    permisos: {
      dashboard: {},
      clientes: { crear: true, editar: true, eliminar: true },
      proveedores: { crear: true, editar: true, eliminar: true },
      existencias: { crearProducto: true, crearExistencia: true, trasladarProducto: true, darDeBajaProducto: true },
      compras: { crearCompra: true, crearRemision: true },
      ordenes: { crear: true, editar: true, eliminar: true },
      remisiones: { crear: true, editar: true, eliminar: true },
      pagos: { crearFactura: true, editar: true, eliminar: true },
      usuarios: { crear: true, editar: true, eliminar: true, inhabilitar: true },
      roles: { crear: true, editar: true, inhabilitar: true },
      bodegas: { crear: true, editar: true, eliminar: true },
    },
  },
  {
    id: 2,
    nombre: 'Vendedor',
    descripcion: 'Acceso a módulos de ventas',
    estado: 'activo',
    permisos: {
      dashboard: {},
      clientes: { crear: true, editar: true, eliminar: false },
      proveedores: { crear: false, editar: false, eliminar: false },
      existencias: { crearProducto: false, crearExistencia: false, trasladarProducto: false, darDeBajaProducto: false },
      compras: { crearCompra: false, crearRemision: false },
      ordenes: { crear: true, editar: true, eliminar: false },
      remisiones: { crear: true, editar: false, eliminar: false },
      pagos: { crearFactura: false, editar: false, eliminar: false },
      usuarios: { crear: false, editar: false, eliminar: false, inhabilitar: false },
      roles: { crear: false, editar: false, inhabilitar: false },
      bodegas: { crear: false, editar: false, eliminar: false },
    },
  },
  {
    id: 3,
    nombre: 'Aux. Administrativo',
    descripcion: 'Soporte administrativo general',
    estado: 'activo',
    permisos: {
      dashboard: {},
      clientes: { crear: true, editar: true, eliminar: true },
      proveedores: { crear: true, editar: true, eliminar: true },
      existencias: { crearProducto: true, crearExistencia: true, trasladarProducto: true, darDeBajaProducto: false },
      compras: { crearCompra: true, crearRemision: true },
      ordenes: { crear: true, editar: true, eliminar: true },
      remisiones: { crear: true, editar: true, eliminar: true },
      pagos: { crearFactura: true, editar: true, eliminar: true },
      usuarios: { crear: false, editar: false, eliminar: false, inhabilitar: false },
      roles: { crear: false, editar: false, inhabilitar: false },
      bodegas: { crear: false, editar: false, eliminar: false },
    },
  },
];

export default function Roles() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedRol, setSelectedRol] = useState<Rol | null>(null);
  const [expandedPermissions, setExpandedPermissions] = useState<{ [key: number]: boolean }>({});

  // Estado del formulario
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    permisos: { ...PERMISOS_DEFAULT },
  });

  // Filtrar roles
  const filteredRoles = rolesData.filter((rol) =>
    rol.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rol.descripcion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (rol: Rol) => {
    setSelectedRol(rol);
    setFormData({
      nombre: rol.nombre,
      descripcion: rol.descripcion,
      permisos: { ...rol.permisos },
    });
    setShowEditModal(true);
  };

  const handleChangeStatus = (rol: Rol) => {
    setSelectedRol(rol);
    setShowStatusModal(true);
  };

  const handleCreateRol = () => {
    toast.success('Rol creado exitosamente');
    setShowCreateModal(false);
    setFormData({
      nombre: '',
      descripcion: '',
      permisos: { ...PERMISOS_DEFAULT },
    });
  };

  const handleUpdateRol = () => {
    toast.success('Rol actualizado exitosamente');
    setShowEditModal(false);
  };

  const handleConfirmStatusChange = () => {
    const nuevoEstado = selectedRol?.estado === 'activo' ? 'inactivo' : 'activo';
    toast.success(`Rol ${nuevoEstado === 'activo' ? 'activado' : 'inhabilitado'} exitosamente`);
    setShowStatusModal(false);
  };

  const togglePermission = (moduloId: string, accion: string) => {
    setFormData({
      ...formData,
      permisos: {
        ...formData.permisos,
        [moduloId]: {
          ...formData.permisos[moduloId],
          [accion]: !formData.permisos[moduloId]?.[accion],
        },
      },
    });
  };

  const toggleAllModulePermissions = (moduloId: string, acciones: string[]) => {
    const allEnabled = acciones.every(accion => formData.permisos[moduloId]?.[accion]);
    const newPermissions = acciones.reduce((acc, accion) => {
      acc[accion] = !allEnabled;
      return acc;
    }, {} as PermisoModulo);

    setFormData({
      ...formData,
      permisos: {
        ...formData.permisos,
        [moduloId]: newPermissions,
      },
    });
  };

  const countActivePermissions = (permisos: Permisos) => {
    let count = 0;
    Object.values(permisos).forEach(modulo => {
      Object.values(modulo).forEach(permiso => {
        if (permiso) count++;
      });
    });
    return count;
  };

  const getEstadoBadge = (estado: 'activo' | 'inactivo') => {
    return estado === 'activo'
      ? 'bg-green-100 text-green-800 border-green-200'
      : 'bg-red-100 text-red-800 border-red-200';
  };

  const PermissionsForm = ({ permisos, onToggle, onToggleAll }: { 
    permisos: Permisos, 
    onToggle: (moduloId: string, accion: string) => void,
    onToggleAll: (moduloId: string, acciones: string[]) => void
  }) => (
    <div className="space-y-4 max-h-96 overflow-y-auto">
      {MODULOS.map((modulo) => {
        if (modulo.acciones.length === 0) return null;
        
        const allEnabled = modulo.acciones.every(accion => permisos[modulo.id]?.[accion]);
        const someEnabled = modulo.acciones.some(accion => permisos[modulo.id]?.[accion]);

        return (
          <div key={modulo.id} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="text-gray-900">{modulo.nombre}</h4>
                <p className="text-sm text-gray-500">{modulo.descripcion}</p>
              </div>
              <Checkbox
                checked={allEnabled}
                onCheckedChange={() => onToggleAll(modulo.id, modulo.acciones)}
                className={someEnabled && !allEnabled ? 'bg-blue-100' : ''}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {modulo.acciones.map((accion) => (
                <div key={accion} className="flex items-center gap-2">
                  <Checkbox
                    id={`${modulo.id}-${accion}`}
                    checked={permisos[modulo.id]?.[accion] || false}
                    onCheckedChange={() => onToggle(modulo.id, accion)}
                  />
                  <Label
                    htmlFor={`${modulo.id}-${accion}`}
                    className="text-sm cursor-pointer"
                  >
                    {ETIQUETAS_ACCIONES[accion] || accion}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="mb-2">Roles y Permisos</h1>
        <p className="text-gray-600">
          Gestión de roles y configuración de permisos por módulo
        </p>
      </div>

      {/* Búsqueda y Acción */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Buscar roles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Button
            onClick={() => {
              setFormData({
                nombre: '',
                descripcion: '',
                permisos: { ...PERMISOS_DEFAULT },
              });
              setShowCreateModal(true);
            }}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
          >
            <Plus className="mr-2" size={20} />
            Crear Rol
          </Button>
        </div>
      </div>

      {/* Tabla de Roles */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">#</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead>Permisos Activos</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRoles.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                    No se encontraron roles
                  </TableCell>
                </TableRow>
              ) : (
                filteredRoles.map((rol, index) => (
                  <TableRow key={rol.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell className="text-blue-600">{rol.nombre}</TableCell>
                    <TableCell className="text-gray-600">{rol.descripcion}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-900">{countActivePermissions(rol.permisos)}</span>
                        <button
                          onClick={() => setExpandedPermissions({
                            ...expandedPermissions,
                            [rol.id]: !expandedPermissions[rol.id]
                          })}
                          className="text-blue-600 hover:text-blue-700"
                        >
                          {expandedPermissions[rol.id] ? (
                            <ChevronUp size={16} />
                          ) : (
                            <ChevronDown size={16} />
                          )}
                        </button>
                      </div>
                      {expandedPermissions[rol.id] && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-2 text-xs text-gray-600 space-y-1"
                        >
                          {MODULOS.map(modulo => {
                            const permisosModulo = rol.permisos[modulo.id];
                            if (!permisosModulo) return null;
                            
                            const permisosActivos = Object.entries(permisosModulo)
                              .filter(([_, value]) => value)
                              .map(([key]) => ETIQUETAS_ACCIONES[key] || key);
                            
                            if (permisosActivos.length === 0) return null;
                            
                            return (
                              <div key={modulo.id}>
                                <span className="font-medium">{modulo.nombre}:</span>{' '}
                                {permisosActivos.join(', ')}
                              </div>
                            );
                          })}
                        </motion.div>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge className={getEstadoBadge(rol.estado)}>
                        {rol.estado === 'activo' ? 'Activo' : 'Inactivo'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(rol)}
                          className="text-green-600 hover:text-green-700 hover:bg-green-50"
                        >
                          <Edit size={18} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleChangeStatus(rol)}
                          className={`${
                            rol.estado === 'activo'
                              ? 'text-red-600 hover:text-red-700 hover:bg-red-50'
                              : 'text-green-600 hover:text-green-700 hover:bg-green-50'
                          }`}
                        >
                          <Power size={18} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Modal Crear Rol */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Crear Nuevo Rol</DialogTitle>
            <DialogDescription>
              Define el nombre, descripción y permisos para el nuevo rol
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="nombre">Nombre del Rol *</Label>
              <Input
                id="nombre"
                placeholder="Ej: Supervisor de Ventas"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="descripcion">Descripción</Label>
              <Textarea
                id="descripcion"
                placeholder="Descripción breve del rol..."
                value={formData.descripcion}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                rows={2}
              />
            </div>
            <div>
              <Label className="mb-3 block">Permisos por Módulo</Label>
              <PermissionsForm
                permisos={formData.permisos}
                onToggle={togglePermission}
                onToggleAll={toggleAllModulePermissions}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreateRol} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
              Crear Rol
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Editar Rol */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Editar Rol</DialogTitle>
            <DialogDescription>
              Modifica el nombre, descripción y permisos del rol {selectedRol?.nombre}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-nombre">Nombre del Rol *</Label>
              <Input
                id="edit-nombre"
                placeholder="Ej: Supervisor de Ventas"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="edit-descripcion">Descripción</Label>
              <Textarea
                id="edit-descripcion"
                placeholder="Descripción breve del rol..."
                value={formData.descripcion}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                rows={2}
              />
            </div>
            <div>
              <Label className="mb-3 block">Permisos por Módulo</Label>
              <PermissionsForm
                permisos={formData.permisos}
                onToggle={togglePermission}
                onToggleAll={toggleAllModulePermissions}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleUpdateRol} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
              Guardar Cambios
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Cambiar Estado */}
      <Dialog open={showStatusModal} onOpenChange={setShowStatusModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedRol?.estado === 'activo' ? 'Inhabilitar' : 'Activar'} Rol
            </DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que deseas {selectedRol?.estado === 'activo' ? 'inhabilitar' : 'activar'} el rol "{selectedRol?.nombre}"?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowStatusModal(false)}>
              Cancelar
            </Button>
            <Button
              onClick={handleConfirmStatusChange}
              className={selectedRol?.estado === 'activo' 
                ? 'bg-red-600 hover:bg-red-700' 
                : 'bg-green-600 hover:bg-green-700'
              }
            >
              {selectedRol?.estado === 'activo' ? 'Inhabilitar' : 'Activar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
