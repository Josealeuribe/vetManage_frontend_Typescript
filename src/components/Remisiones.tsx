import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Plus, Eye, Edit, Trash2, FileText } from 'lucide-react';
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
import { Badge } from './ui/badge';

// Datos de ejemplo
const remisionesData = [
  {
    id: 1,
    codigo: 'REM-001',
    ordenRelacionada: 'ORD-001',
    cliente: 'Juan Pérez García',
    fecha: '2024-11-06',
    bodega: 'Bodega Principal',
    estado: 'Despachada',
    responsable: 'Carlos López',
  },
  {
    id: 2,
    codigo: 'REM-002',
    ordenRelacionada: 'ORD-003',
    cliente: 'Carlos Martínez Sánchez',
    fecha: '2024-11-07',
    bodega: 'Bodega Norte',
    estado: 'Pendiente',
    responsable: 'Ana Torres',
  },
  {
    id: 3,
    codigo: 'REM-003',
    ordenRelacionada: 'ORD-005',
    cliente: 'Empresa ABC S.A.S.',
    fecha: '2024-11-08',
    bodega: 'Bodega Sur',
    estado: 'Despachada',
    responsable: 'Luis Ramírez',
  },
  {
    id: 4,
    codigo: 'REM-004',
    ordenRelacionada: 'ORD-002',
    cliente: 'María Rodríguez López',
    fecha: '2024-11-08',
    bodega: 'Bodega Secundaria',
    estado: 'En preparación',
    responsable: 'Sandra Gómez',
  },
];

interface RemisionesProps {
  currentUser: any;
  triggerCreate?: number;
}

export default function Remisiones({ currentUser, triggerCreate }: RemisionesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('all');
  const [filterBodega, setFilterBodega] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedRemision, setSelectedRemision] = useState<any>(null);
  const lastTriggerRef = useRef<number>(triggerCreate || 0);

  // Observar el trigger para abrir el modal de crear
  useEffect(() => {
    if (triggerCreate && triggerCreate > lastTriggerRef.current) {
      lastTriggerRef.current = triggerCreate;
      setShowCreateModal(true);
    }
  }, [triggerCreate]);

  // Filtrar remisiones
  const filteredRemisiones = remisionesData.filter((remision) => {
    const matchSearch = 
      remision.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      remision.ordenRelacionada.toLowerCase().includes(searchTerm.toLowerCase()) ||
      remision.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      remision.responsable.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchEstado = filterEstado === 'all' || remision.estado === filterEstado;
    const matchBodega = filterBodega === 'all' || remision.bodega === filterBodega;

    return matchSearch && matchEstado && matchBodega;
  });

  const handleView = (remision: any) => {
    setSelectedRemision(remision);
    setShowViewModal(true);
  };

  const handleEdit = (remision: any) => {
    setSelectedRemision(remision);
    setShowEditModal(true);
  };

  const handleDelete = (remision: any) => {
    setSelectedRemision(remision);
    setShowDeleteModal(true);
  };

  const getEstadoBadge = (estado: string) => {
    const styles = {
      'Pendiente': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'En preparación': 'bg-blue-100 text-blue-800 border-blue-200',
      'Despachada': 'bg-green-100 text-green-800 border-green-200',
    };
    return styles[estado as keyof typeof styles] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="mb-2">Remisiones</h1>
        <p className="text-gray-600">
          Gestión de remisiones y despachos de productos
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
                placeholder="Buscar por código, orden, cliente o responsable..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Filtro por Estado */}
          <div>
            <Select value={filterEstado} onValueChange={setFilterEstado}>
              <SelectTrigger>
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="Pendiente">Pendiente</SelectItem>
                <SelectItem value="En preparación">En preparación</SelectItem>
                <SelectItem value="Despachada">Despachada</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Filtro por Bodega */}
          <div>
            <Select value={filterBodega} onValueChange={setFilterBodega}>
              <SelectTrigger>
                <SelectValue placeholder="Bodega" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las bodegas</SelectItem>
                <SelectItem value="Bodega Principal">Bodega Principal</SelectItem>
                <SelectItem value="Bodega Secundaria">Bodega Secundaria</SelectItem>
                <SelectItem value="Bodega Norte">Bodega Norte</SelectItem>
                <SelectItem value="Bodega Sur">Bodega Sur</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Botón Crear */}
        <div className="mt-4 flex justify-end">
          <Button 
            onClick={() => setShowCreateModal(true)}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <Plus size={20} className="mr-2" />
            Crear Remisión
          </Button>
        </div>
      </div>

      {/* Tabla de Remisiones */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">#</TableHead>
                <TableHead>Código de Remisión</TableHead>
                <TableHead>Orden Relacionada</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Bodega</TableHead>
                <TableHead>Responsable</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRemisiones.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                    No se encontraron remisiones
                  </TableCell>
                </TableRow>
              ) : (
                filteredRemisiones.map((remision, index) => (
                  <TableRow key={remision.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell className="text-blue-600">{remision.codigo}</TableCell>
                    <TableCell className="text-purple-600">{remision.ordenRelacionada}</TableCell>
                    <TableCell>{remision.cliente}</TableCell>
                    <TableCell>{remision.fecha}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-purple-100 text-purple-800">
                        {remision.bodega}
                      </span>
                    </TableCell>
                    <TableCell className="text-gray-600">{remision.responsable}</TableCell>
                    <TableCell>
                      <Badge className={getEstadoBadge(remision.estado)}>
                        {remision.estado}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleView(remision)}
                          className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        >
                          <Eye size={18} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(remision)}
                          className="text-green-600 hover:text-green-700 hover:bg-green-50"
                        >
                          <Edit size={18} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(remision)}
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
            <DialogTitle>Detalles de la Remisión</DialogTitle>
            <DialogDescription>
              Información completa de la remisión
            </DialogDescription>
          </DialogHeader>
          {selectedRemision && (
            <div className="grid grid-cols-2 gap-4 py-4">
              <div>
                <Label className="text-gray-600">Código de Remisión</Label>
                <p className="mt-1">{selectedRemision.codigo}</p>
              </div>
              <div>
                <Label className="text-gray-600">Orden Relacionada</Label>
                <p className="mt-1 text-purple-600">{selectedRemision.ordenRelacionada}</p>
              </div>
              <div>
                <Label className="text-gray-600">Cliente</Label>
                <p className="mt-1">{selectedRemision.cliente}</p>
              </div>
              <div>
                <Label className="text-gray-600">Fecha</Label>
                <p className="mt-1">{selectedRemision.fecha}</p>
              </div>
              <div>
                <Label className="text-gray-600">Bodega</Label>
                <p className="mt-1">{selectedRemision.bodega}</p>
              </div>
              <div>
                <Label className="text-gray-600">Responsable</Label>
                <p className="mt-1">{selectedRemision.responsable}</p>
              </div>
              <div>
                <Label className="text-gray-600">Estado</Label>
                <p className="mt-1">
                  <Badge className={getEstadoBadge(selectedRemision.estado)}>
                    {selectedRemision.estado}
                  </Badge>
                </p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setShowViewModal(false)}>Cerrar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Crear/Editar Remisión */}
      <Dialog open={showCreateModal || showEditModal} onOpenChange={(open) => {
        if (!open) {
          setShowCreateModal(false);
          setShowEditModal(false);
        }
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {showCreateModal ? 'Crear Nueva Remisión' : 'Editar Remisión'}
            </DialogTitle>
            <DialogDescription>
              {showCreateModal ? 'Complete los datos de la nueva remisión' : 'Modifique los datos de la remisión'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div>
              <Label htmlFor="codigoRemision">Código de Remisión</Label>
              <Input id="codigoRemision" placeholder="REM-XXX" defaultValue={selectedRemision?.codigo} />
            </div>
            <div>
              <Label htmlFor="ordenRelacionada">Orden Relacionada</Label>
              <Select defaultValue={selectedRemision?.ordenRelacionada || ''}>
                <SelectTrigger id="ordenRelacionada">
                  <SelectValue placeholder="Seleccione orden" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ORD-001">ORD-001</SelectItem>
                  <SelectItem value="ORD-002">ORD-002</SelectItem>
                  <SelectItem value="ORD-003">ORD-003</SelectItem>
                  <SelectItem value="ORD-004">ORD-004</SelectItem>
                  <SelectItem value="ORD-005">ORD-005</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="fechaRemision">Fecha</Label>
              <Input id="fechaRemision" type="date" defaultValue={selectedRemision?.fecha} />
            </div>
            <div>
              <Label htmlFor="bodegaRemision">Bodega</Label>
              <Select defaultValue={selectedRemision?.bodega || ''}>
                <SelectTrigger id="bodegaRemision">
                  <SelectValue placeholder="Seleccione bodega" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Bodega Principal">Bodega Principal</SelectItem>
                  <SelectItem value="Bodega Secundaria">Bodega Secundaria</SelectItem>
                  <SelectItem value="Bodega Norte">Bodega Norte</SelectItem>
                  <SelectItem value="Bodega Sur">Bodega Sur</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="responsableRemision">Responsable</Label>
              <Input id="responsableRemision" placeholder="Nombre del responsable" defaultValue={selectedRemision?.responsable} />
            </div>
            <div>
              <Label htmlFor="estadoRemision">Estado</Label>
              <Select defaultValue={selectedRemision?.estado || 'Pendiente'}>
                <SelectTrigger id="estadoRemision">
                  <SelectValue placeholder="Seleccione estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pendiente">Pendiente</SelectItem>
                  <SelectItem value="En preparación">En preparación</SelectItem>
                  <SelectItem value="Despachada">Despachada</SelectItem>
                </SelectContent>
              </Select>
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
              {showCreateModal ? 'Crear Remisión' : 'Guardar Cambios'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Eliminar */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Eliminar Remisión</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea eliminar esta remisión? Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          {selectedRemision && (
            <div className="py-4">
              <p className="text-gray-900">
                Remisión: <span className="text-blue-600">{selectedRemision.codigo}</span>
              </p>
              <p className="text-gray-600 text-sm">
                Orden: {selectedRemision.ordenRelacionada} - {selectedRemision.cliente}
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
