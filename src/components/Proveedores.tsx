import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Search, Plus, Eye, Edit, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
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

// Datos de ejemplo
const proveedoresData = [
  {
    id: 'PRO-001',
    nombre: 'Distribuidora del Norte S.A.',
    tipoDocumento: 'NIT',
    numeroDocumento: '900123456-7',
    email: 'ventas@delnorte.com',
    telefono: '3101234567',
    direccion: 'Zona Industrial Norte',
    ciudad: 'Bogotá',
    departamento: 'Cundinamarca',
    pais: 'Colombia',
    contacto: 'Luis Ramírez',
  },
  {
    id: 'PRO-002',
    nombre: 'Suministros ABC Ltda.',
    tipoDocumento: 'NIT',
    numeroDocumento: '900234567-8',
    email: 'info@suministrosabc.com',
    telefono: '3207654321',
    direccion: 'Carrera 70 #45-23',
    ciudad: 'Medellín',
    departamento: 'Antioquia',
    pais: 'Colombia',
    contacto: 'Andrea Torres',
  },
  {
    id: 'PRO-003',
    nombre: 'Importadora Global S.A.S.',
    tipoDocumento: 'NIT',
    numeroDocumento: '900345678-9',
    email: 'contacto@importglobal.com',
    telefono: '3159876543',
    direccion: 'Avenida El Dorado #90-30',
    ciudad: 'Bogotá',
    departamento: 'Cundinamarca',
    pais: 'Colombia',
    contacto: 'Carlos Mejía',
  },
  {
    id: 'PRO-004',
    nombre: 'Comercializadora del Pacífico',
    tipoDocumento: 'NIT',
    numeroDocumento: '900456789-0',
    email: 'ventas@pacifico.com',
    telefono: '3005678901',
    direccion: 'Calle 5 #30-15',
    ciudad: 'Cali',
    departamento: 'Valle del Cauca',
    pais: 'Colombia',
    contacto: 'María Fernández',
  },
  {
    id: 'PRO-005',
    nombre: 'Juan Carlos Distribuidor',
    tipoDocumento: 'Cédula',
    numeroDocumento: '1234567890',
    email: 'jcarlostribuidor@email.com',
    telefono: '3112345678',
    direccion: 'Calle 100 #20-10',
    ciudad: 'Barranquilla',
    departamento: 'Atlántico',
    pais: 'Colombia',
    contacto: 'Juan Carlos Pérez',
  },
];

interface ProveedoresProps {
  triggerCreate?: number;
}

export default function Proveedores({ triggerCreate }: ProveedoresProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedProveedor, setSelectedProveedor] = useState<any>(null);
  const lastTriggerRef = useRef<number>(triggerCreate || 0);

  // Observar el trigger para abrir el modal de crear
  useEffect(() => {
    if (triggerCreate && triggerCreate > lastTriggerRef.current) {
      lastTriggerRef.current = triggerCreate;
      setSelectedProveedor(null);
      setShowCreateModal(true);
    }
  }, [triggerCreate]);

  // Filtrar proveedores
  const filteredProveedores = proveedoresData.filter((proveedor) => {
    const matchSearch = 
      proveedor.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proveedor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proveedor.numeroDocumento.includes(searchTerm) ||
      proveedor.telefono.includes(searchTerm);

    return matchSearch;
  });

  const handleView = (proveedor: any) => {
    setSelectedProveedor(proveedor);
    setShowViewModal(true);
  };

  const handleEdit = (proveedor: any) => {
    setSelectedProveedor(proveedor);
    setShowEditModal(true);
  };

  const handleDelete = (proveedor: any) => {
    setSelectedProveedor(proveedor);
    setShowDeleteModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="mb-2">Proveedores</h1>
        <p className="text-gray-600">
          Gestión de proveedores del sistema
        </p>
      </div>

      {/* Filters and Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Búsqueda */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Buscar por nombre, email, documento o teléfono..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Botón Crear */}
          <div>
            <Button 
              onClick={() => {
                setSelectedProveedor(null);
                setShowCreateModal(true);
              }}
              className="bg-blue-600 hover:bg-blue-700 w-full md:w-auto"
            >
              <Plus size={20} className="mr-2" />
              Crear Proveedor
            </Button>
          </div>
        </div>
      </div>

      {/* Tabla de Proveedores */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">#</TableHead>
                <TableHead>ID</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Tipo Doc.</TableHead>
                <TableHead>Número Doc.</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Teléfono</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProveedores.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                    No se encontraron proveedores
                  </TableCell>
                </TableRow>
              ) : (
                filteredProveedores.map((proveedor, index) => (
                  <TableRow key={proveedor.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell className="text-gray-600">{proveedor.id}</TableCell>
                    <TableCell className="text-blue-600">{proveedor.nombre}</TableCell>
                    <TableCell>{proveedor.tipoDocumento}</TableCell>
                    <TableCell>{proveedor.numeroDocumento}</TableCell>
                    <TableCell className="text-gray-600">{proveedor.email}</TableCell>
                    <TableCell>{proveedor.telefono}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleView(proveedor)}
                          className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        >
                          <Eye size={18} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(proveedor)}
                          className="text-green-600 hover:text-green-700 hover:bg-green-50"
                        >
                          <Edit size={18} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(proveedor)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 size={18} />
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
            <DialogTitle>Detalles del Proveedor</DialogTitle>
            <DialogDescription>
              Información completa del proveedor
            </DialogDescription>
          </DialogHeader>
          {selectedProveedor && (
            <div className="grid grid-cols-2 gap-4 py-4">
              <div>
                <Label className="text-gray-600">Nombre del Proveedor</Label>
                <p className="mt-1">{selectedProveedor.nombre}</p>
              </div>
              <div>
                <Label className="text-gray-600">Tipo de Documento</Label>
                <p className="mt-1">{selectedProveedor.tipoDocumento}</p>
              </div>
              <div>
                <Label className="text-gray-600">Número de Documento</Label>
                <p className="mt-1">{selectedProveedor.numeroDocumento}</p>
              </div>
              <div>
                <Label className="text-gray-600">Email</Label>
                <p className="mt-1">{selectedProveedor.email}</p>
              </div>
              <div>
                <Label className="text-gray-600">Teléfono</Label>
                <p className="mt-1">{selectedProveedor.telefono}</p>
              </div>
              <div>
                <Label className="text-gray-600">País</Label>
                <p className="mt-1">{selectedProveedor.pais}</p>
              </div>
              <div>
                <Label className="text-gray-600">Departamento</Label>
                <p className="mt-1">{selectedProveedor.departamento}</p>
              </div>
              <div>
                <Label className="text-gray-600">Ciudad</Label>
                <p className="mt-1">{selectedProveedor.ciudad}</p>
              </div>
              <div className="col-span-2">
                <Label className="text-gray-600">Dirección</Label>
                <p className="mt-1">{selectedProveedor.direccion}</p>
              </div>
              <div>
                <Label className="text-gray-600">Persona de Contacto</Label>
                <p className="mt-1">{selectedProveedor.contacto}</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setShowViewModal(false)}>Cerrar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Crear/Editar Proveedor */}
      <Dialog open={showCreateModal || showEditModal} onOpenChange={(open) => {
        if (!open) {
          setShowCreateModal(false);
          setShowEditModal(false);
        }
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {showCreateModal ? 'Crear Proveedor' : 'Editar Proveedor'}
            </DialogTitle>
            <DialogDescription>
              {showCreateModal ? 'Complete los datos del nuevo proveedor' : 'Modifique los datos del proveedor'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="col-span-2">
              <Label htmlFor="nombre">Nombre del Proveedor</Label>
              <Input id="nombre" placeholder="Nombre completo o razón social" defaultValue={selectedProveedor?.nombre} />
            </div>
            <div>
              <Label htmlFor="tipoDoc">Tipo de Documento</Label>
              <Select defaultValue={selectedProveedor?.tipoDocumento || ''}>
                <SelectTrigger id="tipoDoc">
                  <SelectValue placeholder="Seleccione tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Cédula">Cédula</SelectItem>
                  <SelectItem value="NIT">NIT</SelectItem>
                  <SelectItem value="Pasaporte">Pasaporte</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="numDoc">Número de Documento</Label>
              <Input id="numDoc" placeholder="123456789" defaultValue={selectedProveedor?.numeroDocumento} />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="email@ejemplo.com" defaultValue={selectedProveedor?.email} />
            </div>
            <div>
              <Label htmlFor="telefono">Teléfono</Label>
              <Input id="telefono" placeholder="3001234567" defaultValue={selectedProveedor?.telefono} />
            </div>
            <div>
              <Label htmlFor="pais">País</Label>
              <Input id="pais" placeholder="Colombia" defaultValue={selectedProveedor?.pais} />
            </div>
            <div>
              <Label htmlFor="departamento">Departamento</Label>
              <Input id="departamento" placeholder="Cundinamarca" defaultValue={selectedProveedor?.departamento} />
            </div>
            <div>
              <Label htmlFor="ciudad">Ciudad</Label>
              <Input id="ciudad" placeholder="Bogotá" defaultValue={selectedProveedor?.ciudad} />
            </div>
            <div>
              <Label htmlFor="contacto">Persona de Contacto</Label>
              <Input id="contacto" placeholder="Nombre del contacto" defaultValue={selectedProveedor?.contacto} />
            </div>
            <div className="col-span-2">
              <Label htmlFor="direccion">Dirección</Label>
              <Input id="direccion" placeholder="Calle 123 #45-67" defaultValue={selectedProveedor?.direccion} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowCreateModal(false);
              setShowEditModal(false);
            }}>
              Cancelar
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              {showCreateModal ? 'Crear Proveedor' : 'Guardar Cambios'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Eliminar */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Eliminar Proveedor</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea eliminar este proveedor? Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          {selectedProveedor && (
            <div className="py-4">
              <p className="text-gray-900">
                Proveedor: <span className="text-blue-600">{selectedProveedor.nombre}</span>
              </p>
              <p className="text-gray-600 text-sm">
                Documento: {selectedProveedor.numeroDocumento}
              </p>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
              Cancelar
            </Button>
            <Button className="bg-red-600 hover:bg-red-700" onClick={() => setShowDeleteModal(false)}>
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}