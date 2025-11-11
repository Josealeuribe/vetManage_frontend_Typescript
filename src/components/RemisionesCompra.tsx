import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Search, Plus, Eye, Edit, Trash2, Package, Truck, Calendar, MapPin } from 'lucide-react';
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
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';

// Datos de ejemplo
const remisionesCompraData = [
  {
    id: 1,
    codigo: 'REMCOM-001',
    compra: 'COM-001',
    proveedor: 'Distribuidora del Norte S.A.',
    fechaCreacion: '2024-11-08',
    fechaEntrega: '2024-11-10',
    transportista: 'TransLogística S.A.',
    placaVehiculo: 'ABC-123',
    estado: 'En tránsito',
    bodega: 'Bodega Principal',
    direccionEntrega: 'Calle 45 #23-67, Zona Industrial',
    observaciones: 'Entrega programada para las 10:00 AM',
    productos: [
      { nombre: 'Paracetamol 500mg', cantidad: 500, lote: 'LOT-2024-001' },
      { nombre: 'Ibuprofeno 400mg', cantidad: 300, lote: 'LOT-2024-002' },
    ],
  },
  {
    id: 2,
    codigo: 'REMCOM-002',
    compra: 'COM-002',
    proveedor: 'Suministros ABC Ltda.',
    fechaCreacion: '2024-11-07',
    fechaEntrega: '2024-11-09',
    transportista: 'Conductor Propio',
    placaVehiculo: 'XYZ-456',
    estado: 'Entregado',
    bodega: 'Bodega Secundaria',
    direccionEntrega: 'Av. Principal #100-20, Centro',
    observaciones: 'Entrega completada sin novedad',
    productos: [
      { nombre: 'Amoxicilina 500mg', cantidad: 400, lote: 'LOT-2024-003' },
    ],
  },
  {
    id: 3,
    codigo: 'REMCOM-003',
    compra: 'COM-003',
    proveedor: 'Importadora Global S.A.S.',
    fechaCreacion: '2024-11-09',
    fechaEntrega: '2024-11-11',
    transportista: 'Express Cargo',
    placaVehiculo: 'DEF-789',
    estado: 'Pendiente',
    bodega: 'Bodega Principal',
    direccionEntrega: 'Carrera 30 #15-45, Norte',
    observaciones: 'Revisar temperatura de productos',
    productos: [
      { nombre: 'Losartán 50mg', cantidad: 600, lote: 'LOT-2024-004' },
      { nombre: 'Metformina 850mg', cantidad: 400, lote: 'LOT-2024-005' },
    ],
  },
];

interface RemisionesCompraProps {
  triggerCreate?: number;
}

export default function RemisionesCompra({ triggerCreate }: RemisionesCompraProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('all');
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

  // Estado para el formulario
  const [formData, setFormData] = useState({
    compra: '',
    proveedor: '',
    fechaEntrega: '',
    transportista: '',
    placaVehiculo: '',
    bodega: '',
    direccionEntrega: '',
    observaciones: '',
  });

  // Filtrar remisiones
  const filteredRemisiones = remisionesCompraData.filter((remision) => {
    const matchSearch = 
      remision.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      remision.compra.toLowerCase().includes(searchTerm.toLowerCase()) ||
      remision.proveedor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      remision.transportista.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchEstado = filterEstado === 'all' || remision.estado === filterEstado;

    return matchSearch && matchEstado;
  });

  const handleView = (remision: any) => {
    setSelectedRemision(remision);
    setShowViewModal(true);
  };

  const handleEdit = (remision: any) => {
    setSelectedRemision(remision);
    setFormData({
      compra: remision.compra,
      proveedor: remision.proveedor,
      fechaEntrega: remision.fechaEntrega,
      transportista: remision.transportista,
      placaVehiculo: remision.placaVehiculo,
      bodega: remision.bodega,
      direccionEntrega: remision.direccionEntrega,
      observaciones: remision.observaciones,
    });
    setShowEditModal(true);
  };

  const handleDelete = (remision: any) => {
    setSelectedRemision(remision);
    setShowDeleteModal(true);
  };

  const handleCreateRemision = () => {
    // Aquí iría la lógica para crear una nueva remisión
    toast.success('Remisión de compra creada exitosamente');
    setShowCreateModal(false);
    setFormData({
      compra: '',
      proveedor: '',
      fechaEntrega: '',
      transportista: '',
      placaVehiculo: '',
      bodega: '',
      direccionEntrega: '',
      observaciones: '',
    });
  };

  const handleUpdateRemision = () => {
    // Aquí iría la lógica para actualizar la remisión
    toast.success('Remisión de compra actualizada exitosamente');
    setShowEditModal(false);
  };

  const handleDeleteConfirm = () => {
    // Aquí iría la lógica para eliminar la remisión
    toast.success('Remisión de compra eliminada exitosamente');
    setShowDeleteModal(false);
  };

  const getEstadoBadge = (estado: string) => {
    const styles = {
      'Pendiente': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'En tránsito': 'bg-blue-100 text-blue-800 border-blue-200',
      'Entregado': 'bg-green-100 text-green-800 border-green-200',
    };
    return styles[estado as keyof typeof styles] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Búsqueda y Filtros */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Búsqueda */}
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Buscar por código, compra, proveedor o transportista..."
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
                <SelectItem value="En tránsito">En tránsito</SelectItem>
                <SelectItem value="Entregado">Entregado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Botón Crear */}
        <div className="flex justify-end mt-4">
          <Button
            onClick={() => setShowCreateModal(true)}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
          >
            <Plus className="mr-2" size={20} />
            Crear Remisión de Compra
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
                <TableHead>Código</TableHead>
                <TableHead>Compra</TableHead>
                <TableHead>Proveedor</TableHead>
                <TableHead>Fecha Entrega</TableHead>
                <TableHead>Transportista</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRemisiones.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                    No se encontraron remisiones de compra
                  </TableCell>
                </TableRow>
              ) : (
                filteredRemisiones.map((remision, index) => (
                  <TableRow key={remision.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell className="text-blue-600">{remision.codigo}</TableCell>
                    <TableCell>{remision.compra}</TableCell>
                    <TableCell>{remision.proveedor}</TableCell>
                    <TableCell>{remision.fechaEntrega}</TableCell>
                    <TableCell>{remision.transportista}</TableCell>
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

      {/* Modal Ver Remisión */}
      <Dialog open={showViewModal} onOpenChange={setShowViewModal}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Detalles de Remisión de Compra</DialogTitle>
            <DialogDescription>
              Información completa de la remisión {selectedRemision?.codigo}
            </DialogDescription>
          </DialogHeader>
          {selectedRemision && (
            <div className="space-y-6">
              {/* Información General */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-500">Código</Label>
                  <p className="text-blue-600">{selectedRemision.codigo}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Compra</Label>
                  <p>{selectedRemision.compra}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Proveedor</Label>
                  <p>{selectedRemision.proveedor}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Estado</Label>
                  <Badge className={getEstadoBadge(selectedRemision.estado)}>
                    {selectedRemision.estado}
                  </Badge>
                </div>
                <div>
                  <Label className="text-gray-500">Fecha Creación</Label>
                  <p>{selectedRemision.fechaCreacion}</p>
                </div>
                <div>
                  <Label className="text-gray-500">Fecha Entrega</Label>
                  <p>{selectedRemision.fechaEntrega}</p>
                </div>
              </div>

              {/* Información de Transporte */}
              <div>
                <h4 className="mb-3 text-gray-700">Información de Transporte</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gray-500">Transportista</Label>
                    <p>{selectedRemision.transportista}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500">Placa Vehículo</Label>
                    <p>{selectedRemision.placaVehiculo}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500">Bodega Destino</Label>
                    <p>{selectedRemision.bodega}</p>
                  </div>
                  <div>
                    <Label className="text-gray-500">Dirección de Entrega</Label>
                    <p>{selectedRemision.direccionEntrega}</p>
                  </div>
                </div>
              </div>

              {/* Productos */}
              <div>
                <h4 className="mb-3 text-gray-700">Productos</h4>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead>Producto</TableHead>
                        <TableHead>Cantidad</TableHead>
                        <TableHead>Lote</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedRemision.productos.map((producto: any, index: number) => (
                        <TableRow key={index}>
                          <TableCell>{producto.nombre}</TableCell>
                          <TableCell>{producto.cantidad}</TableCell>
                          <TableCell>{producto.lote}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Observaciones */}
              {selectedRemision.observaciones && (
                <div>
                  <Label className="text-gray-500">Observaciones</Label>
                  <p className="text-gray-700 mt-1">{selectedRemision.observaciones}</p>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowViewModal(false)}>
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Crear Remisión */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Crear Remisión de Compra</DialogTitle>
            <DialogDescription>
              Completa la información para crear una nueva remisión de compra
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="compra">Orden de Compra *</Label>
                <Select value={formData.compra} onValueChange={(value) => setFormData({ ...formData, compra: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar compra" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="COM-001">COM-001</SelectItem>
                    <SelectItem value="COM-002">COM-002</SelectItem>
                    <SelectItem value="COM-003">COM-003</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="proveedor">Proveedor *</Label>
                <Select value={formData.proveedor} onValueChange={(value) => setFormData({ ...formData, proveedor: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar proveedor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Distribuidora del Norte S.A.">Distribuidora del Norte S.A.</SelectItem>
                    <SelectItem value="Suministros ABC Ltda.">Suministros ABC Ltda.</SelectItem>
                    <SelectItem value="Importadora Global S.A.S.">Importadora Global S.A.S.</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fechaEntrega">Fecha de Entrega *</Label>
                <Input
                  id="fechaEntrega"
                  type="date"
                  value={formData.fechaEntrega}
                  onChange={(e) => setFormData({ ...formData, fechaEntrega: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="bodega">Bodega Destino *</Label>
                <Select value={formData.bodega} onValueChange={(value) => setFormData({ ...formData, bodega: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar bodega" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Bodega Principal">Bodega Principal</SelectItem>
                    <SelectItem value="Bodega Secundaria">Bodega Secundaria</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="transportista">Transportista *</Label>
                <Input
                  id="transportista"
                  placeholder="Nombre del transportista"
                  value={formData.transportista}
                  onChange={(e) => setFormData({ ...formData, transportista: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="placaVehiculo">Placa Vehículo *</Label>
                <Input
                  id="placaVehiculo"
                  placeholder="ABC-123"
                  value={formData.placaVehiculo}
                  onChange={(e) => setFormData({ ...formData, placaVehiculo: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="direccionEntrega">Dirección de Entrega *</Label>
              <Input
                id="direccionEntrega"
                placeholder="Dirección completa"
                value={formData.direccionEntrega}
                onChange={(e) => setFormData({ ...formData, direccionEntrega: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="observaciones">Observaciones</Label>
              <Textarea
                id="observaciones"
                placeholder="Notas adicionales sobre la remisión..."
                value={formData.observaciones}
                onChange={(e) => setFormData({ ...formData, observaciones: e.target.value })}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreateRemision} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
              Crear Remisión
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Editar Remisión */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Editar Remisión de Compra</DialogTitle>
            <DialogDescription>
              Modifica la información de la remisión {selectedRemision?.codigo}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-compra">Orden de Compra *</Label>
                <Select value={formData.compra} onValueChange={(value) => setFormData({ ...formData, compra: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar compra" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="COM-001">COM-001</SelectItem>
                    <SelectItem value="COM-002">COM-002</SelectItem>
                    <SelectItem value="COM-003">COM-003</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit-proveedor">Proveedor *</Label>
                <Select value={formData.proveedor} onValueChange={(value) => setFormData({ ...formData, proveedor: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar proveedor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Distribuidora del Norte S.A.">Distribuidora del Norte S.A.</SelectItem>
                    <SelectItem value="Suministros ABC Ltda.">Suministros ABC Ltda.</SelectItem>
                    <SelectItem value="Importadora Global S.A.S.">Importadora Global S.A.S.</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-fechaEntrega">Fecha de Entrega *</Label>
                <Input
                  id="edit-fechaEntrega"
                  type="date"
                  value={formData.fechaEntrega}
                  onChange={(e) => setFormData({ ...formData, fechaEntrega: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-bodega">Bodega Destino *</Label>
                <Select value={formData.bodega} onValueChange={(value) => setFormData({ ...formData, bodega: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar bodega" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Bodega Principal">Bodega Principal</SelectItem>
                    <SelectItem value="Bodega Secundaria">Bodega Secundaria</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-transportista">Transportista *</Label>
                <Input
                  id="edit-transportista"
                  placeholder="Nombre del transportista"
                  value={formData.transportista}
                  onChange={(e) => setFormData({ ...formData, transportista: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-placaVehiculo">Placa Vehículo *</Label>
                <Input
                  id="edit-placaVehiculo"
                  placeholder="ABC-123"
                  value={formData.placaVehiculo}
                  onChange={(e) => setFormData({ ...formData, placaVehiculo: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="edit-direccionEntrega">Dirección de Entrega *</Label>
              <Input
                id="edit-direccionEntrega"
                placeholder="Dirección completa"
                value={formData.direccionEntrega}
                onChange={(e) => setFormData({ ...formData, direccionEntrega: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="edit-observaciones">Observaciones</Label>
              <Textarea
                id="edit-observaciones"
                placeholder="Notas adicionales sobre la remisión..."
                value={formData.observaciones}
                onChange={(e) => setFormData({ ...formData, observaciones: e.target.value })}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleUpdateRemision} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
              Guardar Cambios
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Eliminar Remisión */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Eliminar Remisión de Compra</DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que deseas eliminar la remisión {selectedRemision?.codigo}?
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
