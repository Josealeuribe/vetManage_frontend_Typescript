import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Plus, Eye, Edit, Trash2, Calendar } from 'lucide-react';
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
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';

// Datos de ejemplo
const ordenesData = [
  {
    id: 1,
    codigo: 'ORD-001',
    cliente: 'Juan Pérez García',
    fechaCreacion: '2024-11-01',
    fechaVencimiento: '2024-11-15',
    bodega: 'Bodega Principal',
    estado: 'Orden',
    total: '$850,000',
    items: [
      { producto: 'Paracetamol 500mg', cantidad: 100, precio: '$120,000' },
      { producto: 'Ibuprofeno 400mg', cantidad: 50, precio: '$90,000' },
    ],
  },
  {
    id: 2,
    codigo: 'ORD-002',
    cliente: 'María Rodríguez López',
    fechaCreacion: '2024-11-02',
    fechaVencimiento: '2024-11-20',
    bodega: 'Bodega Secundaria',
    estado: 'Cotización',
    total: '$1,200,000',
    items: [
      { producto: 'Amoxicilina 500mg', cantidad: 200, precio: '$500,000' },
      { producto: 'Losartán 50mg', cantidad: 150, precio: '$300,000' },
    ],
  },
  {
    id: 3,
    codigo: 'ORD-003',
    cliente: 'Carlos Martínez Sánchez',
    fechaCreacion: '2024-11-03',
    fechaVencimiento: '2024-11-18',
    bodega: 'Bodega Norte',
    estado: 'Orden',
    total: '$670,000',
    items: [
      { producto: 'Metformina 850mg', cantidad: 120, precio: '$180,000' },
    ],
  },
  {
    id: 4,
    codigo: 'ORD-004',
    cliente: 'Ana Gómez Ramírez',
    fechaCreacion: '2024-11-04',
    fechaVencimiento: '2024-11-25',
    bodega: 'Bodega Principal',
    estado: 'Cotización',
    total: '$450,000',
    items: [
      { producto: 'Aspirina 100mg', cantidad: 80, precio: '$72,000' },
    ],
  },
  {
    id: 5,
    codigo: 'ORD-005',
    cliente: 'Empresa ABC S.A.S.',
    fechaCreacion: '2024-11-05',
    fechaVencimiento: '2024-11-30',
    bodega: 'Bodega Sur',
    estado: 'Orden',
    total: '$2,300,000',
    items: [
      { producto: 'Paracetamol 500mg', cantidad: 500, precio: '$600,000' },
      { producto: 'Ibuprofeno 400mg', cantidad: 300, precio: '$540,000' },
      { producto: 'Amoxicilina 500mg', cantidad: 250, precio: '$625,000' },
    ],
  },
];

interface OrdenesProps {
  currentUser?: any;
  triggerCreate?: number;
}

export default function Ordenes({ currentUser, triggerCreate }: OrdenesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterFechaVencimiento, setFilterFechaVencimiento] = useState('');
  const [filterBodega, setFilterBodega] = useState('all');
  const [filterEstado, setFilterEstado] = useState('all');
  const [filterCodigo, setFilterCodigo] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedOrden, setSelectedOrden] = useState<any>(null);
  const lastTriggerRef = useRef<number>(triggerCreate || 0);

  // Observar el trigger para abrir el modal de crear
  useEffect(() => {
    if (triggerCreate && triggerCreate > lastTriggerRef.current) {
      lastTriggerRef.current = triggerCreate;
      setShowCreateModal(true);
    }
  }, [triggerCreate]);

  // Filtrar ordenes
  const filteredOrdenes = ordenesData.filter((orden) => {
    const matchSearch = 
      orden.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      orden.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      orden.bodega.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchBodega = filterBodega === 'all' || orden.bodega === filterBodega;
    const matchEstado = filterEstado === 'all' || orden.estado === filterEstado;
    const matchCodigo = filterCodigo === '' || orden.codigo.toLowerCase().includes(filterCodigo.toLowerCase());
    const matchFechaVencimiento = filterFechaVencimiento === '' || orden.fechaVencimiento === filterFechaVencimiento;

    return matchSearch && matchBodega && matchEstado && matchCodigo && matchFechaVencimiento;
  });

  const handleView = (orden: any) => {
    setSelectedOrden(orden);
    setShowViewModal(true);
  };

  const handleEdit = (orden: any) => {
    setSelectedOrden(orden);
    setShowEditModal(true);
  };

  const handleDelete = (orden: any) => {
    setSelectedOrden(orden);
    setShowDeleteModal(true);
  };

  const getEstadoBadge = (estado: string) => {
    const styles = {
      'Cotización': 'bg-blue-100 text-blue-800 border-blue-200',
      'Orden': 'bg-green-100 text-green-800 border-green-200',
    };
    return styles[estado as keyof typeof styles] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="mb-2">Órdenes</h1>
        <p className="text-gray-600">
          Gestión de órdenes y cotizaciones de clientes
        </p>
      </div>

      {/* Filters and Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Búsqueda */}
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Buscar por código, cliente o bodega..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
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

          {/* Filtro por Estado */}
          <div>
            <Select value={filterEstado} onValueChange={setFilterEstado}>
              <SelectTrigger>
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="Cotización">Cotización</SelectItem>
                <SelectItem value="Orden">Orden</SelectItem>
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

        {/* Filtro por Fecha de Vencimiento y Botón Crear */}
        <div className="mt-4 flex flex-col md:flex-row gap-4 justify-between">
          <div className="w-full md:w-64">
            <Label htmlFor="fechaVencimiento" className="text-sm text-gray-600 mb-1 block">
              Fecha de Vencimiento
            </Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                id="fechaVencimiento"
                type="date"
                value={filterFechaVencimiento}
                onChange={(e) => setFilterFechaVencimiento(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Button 
            onClick={() => setShowCreateModal(true)}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <Plus size={20} className="mr-2" />
            Crear Orden
          </Button>
        </div>
      </div>

      {/* Tabla de Ordenes */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">#</TableHead>
                <TableHead>Código de Orden</TableHead>
                <TableHead>Nombre del Cliente</TableHead>
                <TableHead>Fecha de Creación</TableHead>
                <TableHead>Fecha de Vencimiento</TableHead>
                <TableHead>Bodega</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrdenes.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                    No se encontraron órdenes
                  </TableCell>
                </TableRow>
              ) : (
                filteredOrdenes.map((orden, index) => (
                  <TableRow key={orden.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell className="text-blue-600">{orden.codigo}</TableCell>
                    <TableCell>{orden.cliente}</TableCell>
                    <TableCell>{orden.fechaCreacion}</TableCell>
                    <TableCell>{orden.fechaVencimiento}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-purple-100 text-purple-800">
                        {orden.bodega}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge className={getEstadoBadge(orden.estado)}>
                        {orden.estado}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleView(orden)}
                          className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        >
                          <Eye size={18} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(orden)}
                          className="text-green-600 hover:text-green-700 hover:bg-green-50"
                        >
                          <Edit size={18} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(orden)}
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
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Detalles de la Orden</DialogTitle>
            <DialogDescription>
              Información completa de la orden
            </DialogDescription>
          </DialogHeader>
          {selectedOrden && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-600">Código de Orden</Label>
                  <p className="mt-1">{selectedOrden.codigo}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Cliente</Label>
                  <p className="mt-1">{selectedOrden.cliente}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Fecha de Creación</Label>
                  <p className="mt-1">{selectedOrden.fechaCreacion}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Fecha de Vencimiento</Label>
                  <p className="mt-1">{selectedOrden.fechaVencimiento}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Bodega</Label>
                  <p className="mt-1">{selectedOrden.bodega}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Estado</Label>
                  <p className="mt-1">
                    <Badge className={getEstadoBadge(selectedOrden.estado)}>
                      {selectedOrden.estado}
                    </Badge>
                  </p>
                </div>
                <div>
                  <Label className="text-gray-600">Total</Label>
                  <p className="mt-1 text-green-600">{selectedOrden.total}</p>
                </div>
              </div>

              <div>
                <Label className="text-gray-600 mb-2 block">Items de la Orden</Label>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Producto</TableHead>
                        <TableHead>Cantidad</TableHead>
                        <TableHead>Precio</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedOrden.items.map((item: any, index: number) => (
                        <TableRow key={index}>
                          <TableCell>{item.producto}</TableCell>
                          <TableCell>{item.cantidad}</TableCell>
                          <TableCell>{item.precio}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setShowViewModal(false)}>Cerrar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Crear/Editar Orden */}
      <Dialog open={showCreateModal || showEditModal} onOpenChange={(open) => {
        if (!open) {
          setShowCreateModal(false);
          setShowEditModal(false);
        }
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {showCreateModal ? 'Crear Nueva Orden' : 'Editar Orden'}
            </DialogTitle>
            <DialogDescription>
              {showCreateModal ? 'Complete los datos de la nueva orden' : 'Modifique los datos de la orden'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div>
              <Label htmlFor="codigoOrden">Código de Orden</Label>
              <Input id="codigoOrden" placeholder="ORD-XXX" defaultValue={selectedOrden?.codigo} />
            </div>
            <div>
              <Label htmlFor="clienteOrden">Cliente</Label>
              <Select defaultValue={selectedOrden?.cliente || ''}>
                <SelectTrigger id="clienteOrden">
                  <SelectValue placeholder="Seleccione cliente" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Juan Pérez García">Juan Pérez García</SelectItem>
                  <SelectItem value="María Rodríguez López">María Rodríguez López</SelectItem>
                  <SelectItem value="Carlos Martínez Sánchez">Carlos Martínez Sánchez</SelectItem>
                  <SelectItem value="Ana Gómez Ramírez">Ana Gómez Ramírez</SelectItem>
                  <SelectItem value="Empresa ABC S.A.S.">Empresa ABC S.A.S.</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="fechaCreacionOrden">Fecha de Creación</Label>
              <Input id="fechaCreacionOrden" type="date" defaultValue={selectedOrden?.fechaCreacion} />
            </div>
            <div>
              <Label htmlFor="fechaVencimientoOrden">Fecha de Vencimiento</Label>
              <Input id="fechaVencimientoOrden" type="date" defaultValue={selectedOrden?.fechaVencimiento} />
            </div>
            <div>
              <Label htmlFor="bodegaOrden">Bodega</Label>
              <Select defaultValue={selectedOrden?.bodega || ''}>
                <SelectTrigger id="bodegaOrden">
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
              <Label htmlFor="estadoOrden">Estado</Label>
              <Select defaultValue={selectedOrden?.estado || 'Cotización'}>
                <SelectTrigger id="estadoOrden">
                  <SelectValue placeholder="Seleccione estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Cotización">Cotización</SelectItem>
                  <SelectItem value="Orden">Orden</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2">
              <Label htmlFor="totalOrden">Total</Label>
              <Input id="totalOrden" placeholder="$0" defaultValue={selectedOrden?.total} />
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
              {showCreateModal ? 'Crear Orden' : 'Guardar Cambios'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Eliminar */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Eliminar Orden</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea eliminar esta orden? Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          {selectedOrden && (
            <div className="py-4">
              <p className="text-gray-900">
                Orden: <span className="text-blue-600">{selectedOrden.codigo}</span>
              </p>
              <p className="text-gray-600 text-sm">
                Cliente: {selectedOrden.cliente}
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
