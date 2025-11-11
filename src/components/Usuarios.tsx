import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Plus, Eye, Edit, Trash2 } from 'lucide-react';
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
import { Switch } from './ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { toast } from 'sonner';

// Datos de usuarios - ESTOS SON LOS USUARIOS REALES DEL SISTEMA
export const usuariosData = [
  {
    id: 1,
    nombre: 'Admin',
    apellido: 'Principal',
    email: 'administrador@gmail.com',
    password: '1234',
    bodega: 'Bodega Central',
    rol: 'Administrador',
    estado: true,
    telefono: '300-123-4567',
    documento: '1234567890',
  },
  {
    id: 2,
    nombre: 'Juan',
    apellido: 'Vendedor',
    email: 'vendedor@gmail.com',
    password: '1234',
    bodega: 'Bodega Norte',
    rol: 'Vendedor',
    estado: true,
    telefono: '310-234-5678',
    documento: '2345678901',
  },
  {
    id: 3,
    nombre: 'María',
    apellido: 'Administrativa',
    email: 'auxadministrativo@gmail.com',
    password: '1234',
    bodega: 'Bodega Central',
    rol: 'Aux. Administrativo',
    estado: true,
    telefono: '320-345-6789',
    documento: '3456789012',
  },
  {
    id: 4,
    nombre: 'Carlos',
    apellido: 'Logística',
    email: 'auxlogistico@gmail.com',
    password: '1234',
    bodega: 'Bodega Sur',
    rol: 'Aux. Logistico',
    estado: true,
    telefono: '315-456-7890',
    documento: '4567890123',
  },
  {
    id: 5,
    nombre: 'Pedro',
    apellido: 'Conductor',
    email: 'conductor@gmail.com',
    password: '1234',
    bodega: 'Bodega Norte',
    rol: 'Conductor',
    estado: true,
    telefono: '305-567-8901',
    documento: '5678901234',
  },
];

export default function Usuarios() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUsuario, setSelectedUsuario] = useState<any>(null);
  const [usuarios, setUsuarios] = useState(usuariosData);

  // Estado para el formulario
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    password: '',
    bodega: '',
    rol: '',
    telefono: '',
    documento: '',
  });

  // Filtrar usuarios
  const filteredUsuarios = usuarios.filter((usuario) => {
    const matchSearch = 
      usuario.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      usuario.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
      usuario.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      usuario.rol.toLowerCase().includes(searchTerm.toLowerCase());

    return matchSearch;
  });

  const handleView = (usuario: any) => {
    setSelectedUsuario(usuario);
    setShowViewModal(true);
  };

  const handleEdit = (usuario: any) => {
    setSelectedUsuario(usuario);
    setFormData({
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      email: usuario.email,
      password: usuario.password,
      bodega: usuario.bodega,
      rol: usuario.rol,
      telefono: usuario.telefono,
      documento: usuario.documento,
    });
    setShowEditModal(true);
  };

  const handleDelete = (usuario: any) => {
    setSelectedUsuario(usuario);
    setShowDeleteModal(true);
  };

  const handleToggleEstado = (usuarioId: number) => {
    setUsuarios(usuarios.map(u => 
      u.id === usuarioId ? { ...u, estado: !u.estado } : u
    ));
    const usuario = usuarios.find(u => u.id === usuarioId);
    toast.success(`Usuario ${usuario?.estado ? 'deshabilitado' : 'habilitado'} exitosamente`);
  };

  const handleCreateUsuario = () => {
    // Aquí iría la lógica para crear un nuevo usuario
    toast.success('Usuario creado exitosamente');
    setShowCreateModal(false);
    setFormData({
      nombre: '',
      apellido: '',
      email: '',
      password: '',
      bodega: '',
      rol: '',
      telefono: '',
      documento: '',
    });
  };

  const handleUpdateUsuario = () => {
    // Aquí iría la lógica para actualizar el usuario
    toast.success('Usuario actualizado exitosamente');
    setShowEditModal(false);
  };

  const handleDeleteConfirm = () => {
    // Aquí iría la lógica para eliminar el usuario
    toast.success('Usuario eliminado exitosamente');
    setShowDeleteModal(false);
  };

  const getRolBadge = (rol: string) => {
    const styles = {
      'Administrador': 'bg-purple-100 text-purple-800 border-purple-200',
      'Vendedor': 'bg-blue-100 text-blue-800 border-blue-200',
      'Aux. Administrativo': 'bg-green-100 text-green-800 border-green-200',
      'Aux. Logistico': 'bg-orange-100 text-orange-800 border-orange-200',
      'Conductor': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    };
    return styles[rol as keyof typeof styles] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900">Gestión de Usuarios</h2>
        <p className="text-gray-500 mt-1">Administra los usuarios del sistema</p>
      </div>

      {/* Búsqueda y Acciones */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Barra de búsqueda */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <Input
              type="text"
              placeholder="Buscar por nombre, apellido, email o rol..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <Button
            onClick={() => {
              setSelectedUsuario(null);
              setShowCreateModal(true);
            }}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
          >
            <Plus className="mr-2" size={20} />
            Crear Usuario
          </Button>
        </div>
      </div>

      {/* Tabla de Usuarios */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="w-12">#</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Apellido</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Bodega</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-center">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsuarios.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center text-gray-500 py-8">
                    No se encontraron usuarios
                  </TableCell>
                </TableRow>
              ) : (
                filteredUsuarios.map((usuario, index) => (
                  <TableRow key={usuario.id} className="hover:bg-gray-50">
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{usuario.nombre}</TableCell>
                    <TableCell>{usuario.apellido}</TableCell>
                    <TableCell>{usuario.email}</TableCell>
                    <TableCell>{usuario.bodega}</TableCell>
                    <TableCell>
                      <Badge className={getRolBadge(usuario.rol)}>
                        {usuario.rol}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={usuario.estado}
                          onCheckedChange={() => handleToggleEstado(usuario.id)}
                        />
                        <span className={`text-sm ${usuario.estado ? 'text-green-600' : 'text-red-600'}`}>
                          {usuario.estado ? 'Activo' : 'Inactivo'}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleView(usuario)}
                          className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        >
                          <Eye size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(usuario)}
                          className="text-green-600 hover:text-green-700 hover:bg-green-50"
                        >
                          <Edit size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(usuario)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 size={16} />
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

      {/* Modal Ver Detalles */}
      <Dialog open={showViewModal} onOpenChange={setShowViewModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Detalles del Usuario</DialogTitle>
            <DialogDescription>
              Información completa del usuario
            </DialogDescription>
          </DialogHeader>
          {selectedUsuario && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-500 text-sm">Nombre</Label>
                  <p className="mt-1">{selectedUsuario.nombre}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Apellido</Label>
                  <p className="mt-1">{selectedUsuario.apellido}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Email</Label>
                  <p className="mt-1">{selectedUsuario.email}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Documento</Label>
                  <p className="mt-1">{selectedUsuario.documento}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Teléfono</Label>
                  <p className="mt-1">{selectedUsuario.telefono}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Bodega</Label>
                  <p className="mt-1">{selectedUsuario.bodega}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Rol</Label>
                  <div className="mt-1">
                    <Badge className={getRolBadge(selectedUsuario.rol)}>
                      {selectedUsuario.rol}
                    </Badge>
                  </div>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Estado</Label>
                  <p className={`mt-1 ${selectedUsuario.estado ? 'text-green-600' : 'text-red-600'}`}>
                    {selectedUsuario.estado ? 'Activo' : 'Inactivo'}
                  </p>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowViewModal(false)}>
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Crear Usuario */}
      <Dialog open={showCreateModal} onOpenChange={(open) => {
        if (!open) {
          setShowCreateModal(false);
          setFormData({
            nombre: '',
            apellido: '',
            email: '',
            password: '',
            bodega: '',
            rol: '',
            telefono: '',
            documento: '',
          });
        } else {
          setShowCreateModal(true);
        }
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Crear Usuario</DialogTitle>
            <DialogDescription>
              Completa los datos para crear un nuevo usuario
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="nombre">Nombre *</Label>
                <Input
                  id="nombre"
                  placeholder="Juan"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="apellido">Apellido *</Label>
                <Input
                  id="apellido"
                  placeholder="Pérez"
                  value={formData.apellido}
                  onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="documento">Documento *</Label>
                <Input
                  id="documento"
                  placeholder="1234567890"
                  value={formData.documento}
                  onChange={(e) => setFormData({ ...formData, documento: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="telefono">Teléfono *</Label>
                <Input
                  id="telefono"
                  placeholder="300-123-4567"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="usuario@ejemplo.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="password">Contraseña *</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="bodega">Bodega *</Label>
                <Select value={formData.bodega} onValueChange={(value) => setFormData({ ...formData, bodega: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar bodega" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Bodega Central">Bodega Central</SelectItem>
                    <SelectItem value="Bodega Norte">Bodega Norte</SelectItem>
                    <SelectItem value="Bodega Sur">Bodega Sur</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="rol">Rol *</Label>
                <Select value={formData.rol} onValueChange={(value) => setFormData({ ...formData, rol: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Administrador">Administrador</SelectItem>
                    <SelectItem value="Vendedor">Vendedor</SelectItem>
                    <SelectItem value="Aux. Administrativo">Aux. Administrativo</SelectItem>
                    <SelectItem value="Aux. Logistico">Aux. Logistico</SelectItem>
                    <SelectItem value="Conductor">Conductor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreateUsuario} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
              Crear Usuario
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Editar Usuario */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Editar Usuario</DialogTitle>
            <DialogDescription>
              Modifica los datos del usuario
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-nombre">Nombre *</Label>
                <Input
                  id="edit-nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-apellido">Apellido *</Label>
                <Input
                  id="edit-apellido"
                  value={formData.apellido}
                  onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-documento">Documento *</Label>
                <Input
                  id="edit-documento"
                  value={formData.documento}
                  onChange={(e) => setFormData({ ...formData, documento: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-telefono">Teléfono *</Label>
                <Input
                  id="edit-telefono"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-email">Email *</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-password">Contraseña</Label>
                <Input
                  id="edit-password"
                  type="password"
                  placeholder="Dejar en blanco para no cambiar"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-bodega">Bodega *</Label>
                <Select value={formData.bodega} onValueChange={(value) => setFormData({ ...formData, bodega: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar bodega" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Bodega Central">Bodega Central</SelectItem>
                    <SelectItem value="Bodega Norte">Bodega Norte</SelectItem>
                    <SelectItem value="Bodega Sur">Bodega Sur</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit-rol">Rol *</Label>
                <Select value={formData.rol} onValueChange={(value) => setFormData({ ...formData, rol: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar rol" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Administrador">Administrador</SelectItem>
                    <SelectItem value="Vendedor">Vendedor</SelectItem>
                    <SelectItem value="Aux. Administrativo">Aux. Administrativo</SelectItem>
                    <SelectItem value="Aux. Logistico">Aux. Logistico</SelectItem>
                    <SelectItem value="Conductor">Conductor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleUpdateUsuario} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
              Guardar Cambios
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Eliminar Usuario */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Eliminar Usuario</DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que deseas eliminar al usuario {selectedUsuario?.nombre} {selectedUsuario?.apellido}?
              Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
              Cancelar
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDeleteConfirm}
              className="bg-red-600 hover:bg-red-700"
            >
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}