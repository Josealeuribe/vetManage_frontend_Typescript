import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Plus, Eye, Edit, Trash2, ChevronDown } from 'lucide-react';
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
const clientesData = [
  {
    id: 1,
    codigo: 'CLI-001',
    nombre: 'Juan Pérez García',
    email: 'juan.perez@email.com',
    tipoDocumento: 'Cédula',
    numeroDocumento: '1234567890',
    ciudad: 'Bogotá',
    telefono: '3001234567',
    direccion: 'Calle 123 #45-67',
  },
  {
    id: 2,
    codigo: 'CLI-002',
    nombre: 'María Rodríguez López',
    email: 'maria.rodriguez@email.com',
    tipoDocumento: 'NIT',
    numeroDocumento: '900123456-1',
    ciudad: 'Medellín',
    telefono: '3007654321',
    direccion: 'Carrera 50 #30-20',
  },
  {
    id: 3,
    codigo: 'CLI-003',
    nombre: 'Carlos Martínez Sánchez',
    email: 'carlos.martinez@email.com',
    tipoDocumento: 'Cédula',
    numeroDocumento: '9876543210',
    ciudad: 'Cali',
    telefono: '3009876543',
    direccion: 'Avenida 6N #25-45',
  },
  {
    id: 4,
    codigo: 'CLI-004',
    nombre: 'Ana Gómez Ramírez',
    email: 'ana.gomez@email.com',
    tipoDocumento: 'Cédula',
    numeroDocumento: '5678901234',
    ciudad: 'Barranquilla',
    telefono: '3005678901',
    direccion: 'Calle 84 #50-12',
  },
  {
    id: 5,
    codigo: 'CLI-005',
    nombre: 'Empresa ABC S.A.S.',
    email: 'contacto@empresaabc.com',
    tipoDocumento: 'NIT',
    numeroDocumento: '900987654-3',
    ciudad: 'Cartagena',
    telefono: '3002345678',
    direccion: 'Centro Empresarial Torre A',
  },
];

interface ClientesProps {
  triggerCreate?: number;
}

export default function Clientes({ triggerCreate }: ClientesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTipoDoc, setFilterTipoDoc] = useState('all');
  const [filterCodigo, setFilterCodigo] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCliente, setSelectedCliente] = useState<any>(null);
  const lastTriggerRef = useRef<number>(triggerCreate || 0);

  // Observar el trigger para abrir el modal de crear
  useEffect(() => {
    if (triggerCreate && triggerCreate > lastTriggerRef.current) {
      lastTriggerRef.current = triggerCreate;
      setSelectedCliente(null);
      setShowCreateModal(true);
    }
  }, [triggerCreate]);

  // Filtrar clientes
  const filteredClientes = clientesData.filter((cliente) => {
    const matchSearch = 
      cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cliente.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cliente.numeroDocumento.includes(searchTerm) ||
      cliente.ciudad.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchTipoDoc = filterTipoDoc === 'all' || cliente.tipoDocumento === filterTipoDoc;
    const matchCodigo = filterCodigo === '' || cliente.codigo.toLowerCase().includes(filterCodigo.toLowerCase());

    return matchSearch && matchTipoDoc && matchCodigo;
  });

  const handleView = (cliente: any) => {
    setSelectedCliente(cliente);
    setShowViewModal(true);
  };

  const handleEdit = (cliente: any) => {
    setSelectedCliente(cliente);
    setShowEditModal(true);
  };

  const handleDelete = (cliente: any) => {
    setSelectedCliente(cliente);
    setShowDeleteModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="mb-2">Clientes</h1>
        <p className="text-gray-600">
          Gestión de clientes del sistema
        </p>
      </div>

      {/* Filters and Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Búsqueda */}
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Buscar por nombre, email, documento o ciudad..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Filtro por Tipo de Documento */}
          <div>
            <Select value={filterTipoDoc} onValueChange={setFilterTipoDoc}>
              <SelectTrigger>
                <SelectValue placeholder="Tipo de documento" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los documentos</SelectItem>
                <SelectItem value="Cédula">Cédula</SelectItem>
                <SelectItem value="NIT">NIT</SelectItem>
                <SelectItem value="Pasaporte">Pasaporte</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Filtro por Código */}
          <div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Filtrar por código..."
                value={filterCodigo}
                onChange={(e) => setFilterCodigo(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        {/* Botón Crear */}
        <div className="mt-4 flex justify-end">
          <Button 
            onClick={() => {
              setSelectedCliente(null);
              setShowCreateModal(true);
            }}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <Plus size={20} className="mr-2" />
            Crear Cliente
          </Button>
        </div>
      </div>

      {/* Tabla de Clientes */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">#</TableHead>
                <TableHead>Código</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Tipo Doc.</TableHead>
                <TableHead>Número Doc.</TableHead>
                <TableHead>Ciudad/Municipio</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClientes.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                    No se encontraron clientes
                  </TableCell>
                </TableRow>
              ) : (
                filteredClientes.map((cliente, index) => (
                  <TableRow key={cliente.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell className="text-blue-600">{cliente.codigo}</TableCell>
                    <TableCell>{cliente.nombre}</TableCell>
                    <TableCell className="text-gray-600">{cliente.email}</TableCell>
                    <TableCell>{cliente.tipoDocumento}</TableCell>
                    <TableCell>{cliente.numeroDocumento}</TableCell>
                    <TableCell>{cliente.ciudad}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleView(cliente)}
                          className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        >
                          <Eye size={18} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(cliente)}
                          className="text-green-600 hover:text-green-700 hover:bg-green-50"
                        >
                          <Edit size={18} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(cliente)}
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
            <DialogTitle>Detalles del Cliente</DialogTitle>
            <DialogDescription>
              Información completa del cliente
            </DialogDescription>
          </DialogHeader>
          {selectedCliente && (
            <div className="grid grid-cols-2 gap-4 py-4">
              <div>
                <Label className="text-gray-600">Código de Cliente</Label>
                <p className="mt-1">{selectedCliente.codigo}</p>
              </div>
              <div>
                <Label className="text-gray-600">Nombre Completo</Label>
                <p className="mt-1">{selectedCliente.nombre}</p>
              </div>
              <div>
                <Label className="text-gray-600">Email</Label>
                <p className="mt-1">{selectedCliente.email}</p>
              </div>
              <div>
                <Label className="text-gray-600">Teléfono</Label>
                <p className="mt-1">{selectedCliente.telefono}</p>
              </div>
              <div>
                <Label className="text-gray-600">Tipo de Documento</Label>
                <p className="mt-1">{selectedCliente.tipoDocumento}</p>
              </div>
              <div>
                <Label className="text-gray-600">Número de Documento</Label>
                <p className="mt-1">{selectedCliente.numeroDocumento}</p>
              </div>
              <div>
                <Label className="text-gray-600">Ciudad/Municipio</Label>
                <p className="mt-1">{selectedCliente.ciudad}</p>
              </div>
              <div>
                <Label className="text-gray-600">Dirección</Label>
                <p className="mt-1">{selectedCliente.direccion}</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setShowViewModal(false)}>Cerrar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Crear/Editar Cliente */}
      <Dialog open={showCreateModal || showEditModal} onOpenChange={(open) => {
        if (!open) {
          setShowCreateModal(false);
          setShowEditModal(false);
        }
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {showCreateModal ? 'Crear Cliente' : 'Editar Cliente'}
            </DialogTitle>
            <DialogDescription>
              {showCreateModal ? 'Complete los datos del nuevo cliente' : 'Modifique los datos del cliente'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div>
              <Label htmlFor="tipoDoc">Tipo de Documento</Label>
              <Select defaultValue={selectedCliente?.tipoDocumento || ''}>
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
              <Input id="numDoc" placeholder="123456789" defaultValue={selectedCliente?.numeroDocumento} />
            </div>
            <div>
              <Label htmlFor="codigo">Código de Cliente</Label>
              <Input id="codigo" placeholder="CLI-XXX" defaultValue={selectedCliente?.codigo} />
            </div>
            <div>
              <Label htmlFor="nombre">Nombre Completo</Label>
              <Input id="nombre" placeholder="Nombre completo" defaultValue={selectedCliente?.nombre} />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="email@ejemplo.com" defaultValue={selectedCliente?.email} />
            </div>
            <div>
              <Label htmlFor="telefono">Teléfono</Label>
              <Input id="telefono" placeholder="3001234567" defaultValue={selectedCliente?.telefono} />
            </div>
            <div>
              <Label htmlFor="ciudad">Ciudad/Municipio</Label>
              <Input id="ciudad" placeholder="Bogotá" defaultValue={selectedCliente?.ciudad} />
            </div>
            <div>
              <Label htmlFor="direccion">Dirección</Label>
              <Input id="direccion" placeholder="Calle 123 #45-67" defaultValue={selectedCliente?.direccion} />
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
              {showCreateModal ? 'Crear Cliente' : 'Guardar Cambios'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Eliminar */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Eliminar Cliente</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea eliminar este cliente? Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          {selectedCliente && (
            <div className="py-4">
              <p className="text-gray-900">
                Cliente: <span className="text-blue-600">{selectedCliente.nombre}</span>
              </p>
              <p className="text-gray-600 text-sm">
                Código: {selectedCliente.codigo}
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