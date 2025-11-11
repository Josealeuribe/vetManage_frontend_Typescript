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
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';

interface PagosAbonosProps {
  currentUser: any;
  triggerCreate?: number;
}

// Datos de clientes
const clientesData = [
  { id: 1, nombre: 'Juan Pérez García' },
  { id: 2, nombre: 'María Rodríguez López' },
  { id: 3, nombre: 'Carlos Martínez Sánchez' },
  { id: 4, nombre: 'Ana Gómez Ramírez' },
  { id: 5, nombre: 'Empresa ABC S.A.S.' },
  { id: 6, nombre: 'Distribuidora del Norte S.A.' },
  { id: 7, nombre: 'Suministros ABC Ltda.' },
];

// Datos de remisiones (solo las entregadas)
const remisionesData = [
  {
    id: 1,
    codigo: 'REM-001',
    cliente: 'Juan Pérez García',
    fecha: '12/04/2025',
    total: 5200300,
    estado: 'Entregada',
    facturada: false,
  },
  {
    id: 2,
    codigo: 'REM-002',
    cliente: 'Juan Pérez García',
    fecha: '13/05/2025',
    total: 7300100,
    estado: 'Entregada',
    facturada: false,
  },
  {
    id: 3,
    codigo: 'REM-003',
    cliente: 'Juan Pérez García',
    fecha: '11/06/2025',
    total: 1500000,
    estado: 'Entregada',
    facturada: false,
  },
  {
    id: 4,
    codigo: 'REM-004',
    cliente: 'María Rodríguez López',
    fecha: '10/05/2025',
    total: 3400000,
    estado: 'Entregada',
    facturada: false,
  },
  {
    id: 5,
    codigo: 'REM-005',
    cliente: 'María Rodríguez López',
    fecha: '15/05/2025',
    total: 2100000,
    estado: 'Entregada',
    facturada: false,
  },
  {
    id: 6,
    codigo: 'REM-006',
    cliente: 'Carlos Martínez Sánchez',
    fecha: '20/06/2025',
    total: 4500000,
    estado: 'Entregada',
    facturada: false,
  },
];

// Datos de ejemplo para facturas
const facturasData = [
  {
    id: 1,
    codigoFactura: 'FAC-001',
    fechaEmision: '2024-10-15',
    fechaVencimiento: '2024-11-15',
    total: '$5,450,000',
    abono: '$2,000,000',
    estado: 'Pendiente',
    cliente: 'Distribuidora del Norte S.A.',
    descripcion: 'Factura por compra de medicamentos e insumos médicos',
    saldo: '$3,450,000',
  },
  {
    id: 2,
    codigoFactura: 'FAC-002',
    fechaEmision: '2024-10-20',
    fechaVencimiento: '2024-11-20',
    total: '$3,200,000',
    abono: '$3,200,000',
    estado: 'Pagado',
    cliente: 'Suministros ABC Ltda.',
    descripcion: 'Factura por servicios administrativos',
    saldo: '$0',
  },
  {
    id: 3,
    codigoFactura: 'FAC-003',
    fechaEmision: '2024-10-25',
    fechaVencimiento: '2024-11-25',
    total: '$8,750,000',
    abono: '$5,000,000',
    estado: 'Pendiente',
    cliente: 'Importadora Global S.A.S.',
    descripcion: 'Factura por compra de equipos médicos',
    saldo: '$3,750,000',
  },
  {
    id: 4,
    codigoFactura: 'FAC-004',
    fechaEmision: '2024-11-01',
    fechaVencimiento: '2024-12-01',
    total: '$2,100,000',
    abono: '$0',
    estado: 'Pendiente',
    cliente: 'Comercializadora del Pacífico',
    descripcion: 'Factura por insumos de oficina',
    saldo: '$2,100,000',
  },
  {
    id: 5,
    codigoFactura: 'FAC-005',
    fechaEmision: '2024-11-05',
    fechaVencimiento: '2024-12-05',
    total: '$4,900,000',
    abono: '$4,900,000',
    estado: 'Pagado',
    cliente: 'Juan Carlos Distribuidor',
    descripcion: 'Factura por compra de materiales de laboratorio',
    saldo: '$0',
  },
  {
    id: 6,
    codigoFactura: 'FAC-006',
    fechaEmision: '2024-11-07',
    fechaVencimiento: '2024-12-07',
    total: '$6,300,000',
    abono: '$1,500,000',
    estado: 'Pendiente',
    cliente: 'Proveedora Nacional S.A.',
    descripcion: 'Factura por servicios de mantenimiento',
    saldo: '$4,800,000',
  },
];

export default function PagosAbonos({ currentUser, triggerCreate }: PagosAbonosProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('all');
  const [filterNumFactura, setFilterNumFactura] = useState('');
  const [filterFechaInicio, setFilterFechaInicio] = useState('');
  const [filterFechaVencimiento, setFilterFechaVencimiento] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedFactura, setSelectedFactura] = useState<any>(null);
  const lastTriggerRef = useRef<number>(triggerCreate || 0);

  // Estados para el nuevo formulario de factura
  const [clienteSeleccionado, setClienteSeleccionado] = useState('');
  const [fechaVencimiento, setFechaVencimiento] = useState('');
  const [nota, setNota] = useState('');
  const [remisionesSeleccionadas, setRemisionesSeleccionadas] = useState<number[]>([]);

  // Escuchar trigger del sidebar
  useEffect(() => {
    if (triggerCreate && triggerCreate > lastTriggerRef.current) {
      lastTriggerRef.current = triggerCreate;
      limpiarFormularioFactura();
      setShowCreateModal(true);
    }
  }, [triggerCreate]);

  // Estado para el formulario
  const [formData, setFormData] = useState({
    codigoFactura: '',
    fechaEmision: '',
    fechaVencimiento: '',
    total: '',
    abono: '',
    cliente: '',
    descripcion: '',
  });

  // Limpiar formulario de factura
  const limpiarFormularioFactura = () => {
    setClienteSeleccionado('');
    setFechaVencimiento('');
    setNota('');
    setRemisionesSeleccionadas([]);
  };

  // Generar código de factura automáticamente
  const generarCodigoFactura = () => {
    const ultimoCodigo = facturasData.length > 0 ? facturasData[facturasData.length - 1].codigoFactura : 'FAC-000';
    const numero = parseInt(ultimoCodigo.split('-')[1]) + 1;
    return `FAC-${String(numero).padStart(3, '0')}`;
  };

  // Obtener fecha actual en formato YYYY-MM-DD
  const getFechaActual = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  // Obtener fecha en formato DD/MM/YYYY
  const getFechaFormateada = () => {
    const today = new Date();
    const dia = String(today.getDate()).padStart(2, '0');
    const mes = String(today.getMonth() + 1).padStart(2, '0');
    const anio = today.getFullYear();
    return `${dia}/${mes}/${anio}`;
  };

  // Filtrar remisiones del cliente seleccionado que no estén facturadas y estén entregadas
  const remisionesDelCliente = remisionesData.filter(
    (remision) => remision.cliente === clienteSeleccionado && !remision.facturada && remision.estado === 'Entregada'
  );

  // Calcular total de la factura basado en las remisiones seleccionadas
  const calcularTotalFactura = () => {
    let total = 0;
    remisionesSeleccionadas.forEach((remisionId) => {
      const remision = remisionesData.find((r) => r.id === remisionId);
      if (remision) {
        total += remision.total;
      }
    });
    return total;
  };

  // Formatear número a pesos colombianos
  const formatearPesos = (valor: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(valor);
  };

  // Manejar selección/deselección de remisión
  const handleToggleRemision = (remisionId: number) => {
    setRemisionesSeleccionadas((prev) => {
      if (prev.includes(remisionId)) {
        return prev.filter((id) => id !== remisionId);
      } else {
        return [...prev, remisionId];
      }
    });
  };

  // Filtrar facturas
  const filteredFacturas = facturasData.filter((factura) => {
    const matchSearch = 
      factura.codigoFactura.toLowerCase().includes(searchTerm.toLowerCase()) ||
      factura.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      factura.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchEstado = filterEstado === 'all' || factura.estado === filterEstado;
    const matchNumFactura = filterNumFactura === '' || factura.codigoFactura.toLowerCase().includes(filterNumFactura.toLowerCase());
    const matchFechaInicio = filterFechaInicio === '' || factura.fechaEmision >= filterFechaInicio;
    const matchFechaVencimiento = filterFechaVencimiento === '' || factura.fechaVencimiento <= filterFechaVencimiento;

    return matchSearch && matchEstado && matchNumFactura && matchFechaInicio && matchFechaVencimiento;
  });

  const handleView = (factura: any) => {
    setSelectedFactura(factura);
    setShowViewModal(true);
  };

  const handleEdit = (factura: any) => {
    setSelectedFactura(factura);
    setFormData({
      codigoFactura: factura.codigoFactura,
      fechaEmision: factura.fechaEmision,
      fechaVencimiento: factura.fechaVencimiento,
      total: factura.total,
      abono: factura.abono,
      cliente: factura.cliente,
      descripcion: factura.descripcion,
    });
    setShowEditModal(true);
  };

  const handleDelete = (factura: any) => {
    setSelectedFactura(factura);
    setShowDeleteModal(true);
  };

  const handleCreateFactura = () => {
    // Aquí iría la lógica para crear una nueva factura
    toast.success('Factura creada exitosamente');
    setShowCreateModal(false);
    setFormData({
      codigoFactura: '',
      fechaEmision: '',
      fechaVencimiento: '',
      total: '',
      abono: '',
      cliente: '',
      descripcion: '',
    });
  };

  const handleUpdateFactura = () => {
    // Aquí iría la lógica para actualizar la factura
    toast.success('Factura actualizada exitosamente');
    setShowEditModal(false);
  };

  const handleDeleteConfirm = () => {
    // Aquí iría la lógica para eliminar la factura
    toast.success('Factura eliminada exitosamente');
    setShowDeleteModal(false);
  };

  const getEstadoBadge = (estado: string) => {
    const styles = {
      'Pendiente': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'Pagado': 'bg-green-100 text-green-800 border-green-200',
    };
    return styles[estado as keyof typeof styles] || 'bg-gray-100 text-gray-800';
  };

  // Verificar permisos de escritura
  const hasWritePermission = currentUser.rol === 'Administrador' || currentUser.rol === 'Aux. Administrativo';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900">Pagos y Abonos</h2>
        <p className="text-gray-500 mt-1">Gestiona las facturas, pagos y abonos de la empresa</p>
      </div>

      {/* Búsqueda y Filtros */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
        {/* Barra de búsqueda */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <Input
            type="text"
            placeholder="Buscar por código de factura, cliente o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <Label className="text-sm">Estado</Label>
            <Select value={filterEstado} onValueChange={setFilterEstado}>
              <SelectTrigger>
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="Pendiente">Pendiente</SelectItem>
                <SelectItem value="Pagado">Pagado</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-sm">Número de factura</Label>
            <Input
              type="text"
              placeholder="FACT-2024-001"
              value={filterNumFactura}
              onChange={(e) => setFilterNumFactura(e.target.value)}
            />
          </div>

          <div>
            <Label className="text-sm">Fecha de inicio</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
              <Input
                type="date"
                value={filterFechaInicio}
                onChange={(e) => setFilterFechaInicio(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <div>
            <Label className="text-sm">Fecha de vencimiento</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
              <Input
                type="date"
                value={filterFechaVencimiento}
                onChange={(e) => setFilterFechaVencimiento(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <div className="flex items-end">
            {hasWritePermission && (
              <Button
                onClick={() => setShowCreateModal(true)}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
              >
                <Plus className="mr-2" size={20} />
                Crear Factura
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Tabla de Facturas */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="w-12">#</TableHead>
                <TableHead>Código de la factura</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Fecha de emisión</TableHead>
                <TableHead>Fecha de vencimiento</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Abono</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-center">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredFacturas.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center text-gray-500 py-8">
                    No se encontraron facturas
                  </TableCell>
                </TableRow>
              ) : (
                filteredFacturas.map((factura, index) => (
                  <TableRow key={factura.id} className="hover:bg-gray-50">
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{factura.codigoFactura}</TableCell>
                    <TableCell>{factura.cliente}</TableCell>
                    <TableCell>{factura.fechaEmision}</TableCell>
                    <TableCell>{factura.fechaVencimiento}</TableCell>
                    <TableCell>{factura.total}</TableCell>
                    <TableCell>{factura.abono}</TableCell>
                    <TableCell>
                      <Badge className={getEstadoBadge(factura.estado)}>
                        {factura.estado}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleView(factura)}
                          className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        >
                          <Eye size={16} />
                        </Button>
                        {hasWritePermission && (
                          <>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEdit(factura)}
                              className="text-green-600 hover:text-green-700 hover:bg-green-50"
                            >
                              <Edit size={16} />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(factura)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 size={16} />
                            </Button>
                          </>
                        )}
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
            <DialogTitle>Detalles de la Factura</DialogTitle>
            <DialogDescription>
              Información completa de la factura {selectedFactura?.codigoFactura}
            </DialogDescription>
          </DialogHeader>
          {selectedFactura && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-500 text-sm">Código de Factura</Label>
                  <p className="mt-1">{selectedFactura.codigoFactura}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Estado</Label>
                  <div className="mt-1">
                    <Badge className={getEstadoBadge(selectedFactura.estado)}>
                      {selectedFactura.estado}
                    </Badge>
                  </div>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Fecha de Emisión</Label>
                  <p className="mt-1">{selectedFactura.fechaEmision}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Fecha de Vencimiento</Label>
                  <p className="mt-1">{selectedFactura.fechaVencimiento}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Cliente</Label>
                  <p className="mt-1">{selectedFactura.cliente}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Total</Label>
                  <p className="mt-1">{selectedFactura.total}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Abonado</Label>
                  <p className="mt-1">{selectedFactura.abono}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Saldo Pendiente</Label>
                  <p className="mt-1">{selectedFactura.saldo}</p>
                </div>
              </div>
              <div>
                <Label className="text-gray-500 text-sm">Descripción</Label>
                <p className="mt-1">{selectedFactura.descripcion}</p>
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

      {/* Modal Crear Factura */}
      <Dialog open={showCreateModal} onOpenChange={(open) => {
        if (!open) {
          setShowCreateModal(false);
          limpiarFormularioFactura();
        }
      }}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-center border-b pb-3">{generarCodigoFactura()}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* Encabezado con fechas y cliente */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label className="text-gray-700">Fecha factura</Label>
                <Input 
                  value={getFechaFormateada()} 
                  disabled 
                  className="bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <Label className="text-gray-700">Fecha vencimiento</Label>
                <Input 
                  type="date" 
                  value={fechaVencimiento}
                  onChange={(e) => setFechaVencimiento(e.target.value)}
                />
              </div>
              <div>
                <Label className="text-gray-700">Cliente</Label>
                <Select value={clienteSeleccionado} onValueChange={setClienteSeleccionado}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccione un cliente" />
                  </SelectTrigger>
                  <SelectContent>
                    {clientesData.map((cliente) => (
                      <SelectItem key={cliente.id} value={cliente.nombre}>
                        {cliente.nombre}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Nota */}
            <div>
              <Label className="text-gray-700">Nota</Label>
              <Textarea 
                placeholder="Value" 
                value={nota}
                onChange={(e) => setNota(e.target.value)}
                rows={3}
                className="resize-none"
              />
            </div>

            {/* Remisiones Pendientes por Cliente */}
            {clienteSeleccionado && (
              <div className="space-y-3">
                <div className="border-t pt-4">
                  <h3 className="text-center mb-4">REMISIONES PENDIENTES POR CLIENTE</h3>
                  
                  {remisionesDelCliente.length === 0 ? (
                    <div className="text-center py-8 text-gray-500 border border-dashed border-gray-300 rounded-lg">
                      No hay remisiones entregadas pendientes para este cliente
                    </div>
                  ) : (
                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-gray-50">
                            <TableHead className="w-20 text-center">Seleccione</TableHead>
                            <TableHead>Código remisión</TableHead>
                            <TableHead className="text-center">Fecha</TableHead>
                            <TableHead className="text-right">Total</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {remisionesDelCliente.map((remision) => (
                            <TableRow key={remision.id}>
                              <TableCell className="text-center">
                                <Checkbox
                                  checked={remisionesSeleccionadas.includes(remision.id)}
                                  onCheckedChange={() => handleToggleRemision(remision.id)}
                                />
                              </TableCell>
                              <TableCell>{remision.codigo}</TableCell>
                              <TableCell className="text-center">{remision.fecha}</TableCell>
                              <TableCell className="text-right">{formatearPesos(remision.total)}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Total de la Factura */}
            {remisionesSeleccionadas.length > 0 && (
              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span>Total factura:</span>
                  <span>{formatearPesos(calcularTotalFactura())}</span>
                </div>
              </div>
            )}
          </div>

          <DialogFooter className="gap-2">
            <Button 
              variant="outline" 
              onClick={() => {
                setShowCreateModal(false);
                limpiarFormularioFactura();
              }}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800"
            >
              Cancelar
            </Button>
            <Button 
              onClick={() => {
                if (!clienteSeleccionado || !fechaVencimiento || remisionesSeleccionadas.length === 0) {
                  toast.error('Por favor complete todos los campos y seleccione al menos una remisión');
                  return;
                }
                handleCreateFactura();
                limpiarFormularioFactura();
              }}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              Guardar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Editar Factura */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Editar Factura</DialogTitle>
            <DialogDescription>
              Modifica los datos de la factura {selectedFactura?.codigoFactura}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-codigo">Código de Factura *</Label>
                <Input
                  id="edit-codigo"
                  value={formData.codigoFactura}
                  onChange={(e) => setFormData({ ...formData, codigoFactura: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-cliente">Cliente *</Label>
                <Input
                  id="edit-cliente"
                  value={formData.cliente}
                  onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-fechaEmision">Fecha de Emisión *</Label>
                <Input
                  id="edit-fechaEmision"
                  type="date"
                  value={formData.fechaEmision}
                  onChange={(e) => setFormData({ ...formData, fechaEmision: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-fechaVencimiento">Fecha de Vencimiento *</Label>
                <Input
                  id="edit-fechaVencimiento"
                  type="date"
                  value={formData.fechaVencimiento}
                  onChange={(e) => setFormData({ ...formData, fechaVencimiento: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-total">Total *</Label>
                <Input
                  id="edit-total"
                  value={formData.total}
                  onChange={(e) => setFormData({ ...formData, total: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-abono">Abono</Label>
                <Input
                  id="edit-abono"
                  value={formData.abono}
                  onChange={(e) => setFormData({ ...formData, abono: e.target.value })}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="edit-descripcion">Descripción</Label>
              <Input
                id="edit-descripcion"
                value={formData.descripcion}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleUpdateFactura} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
              Guardar Cambios
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Eliminar Factura */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Eliminar Factura</DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que deseas eliminar la factura {selectedFactura?.codigoFactura}?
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