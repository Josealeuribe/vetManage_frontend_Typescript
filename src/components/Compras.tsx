import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Plus, Eye, Edit, Trash2, Calendar, ShoppingCart, FileText } from 'lucide-react';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import RemisionesCompra from './RemisionesCompra';

// Datos de ejemplo
const comprasData = [
  {
    id: 1,
    codigo: 'COM-001',
    fechaSolicitud: '2024-11-01',
    descripcion: 'Recoger en Bodega Principal - Zona Norte',
    proveedor: 'Distribuidora del Norte S.A.',
    estado: 'Entregado',
    monto: '$2,450,000',
    items: [
      { producto: 'Paracetamol 500mg', cantidad: 500, precioUnitario: '$1,200' },
      { producto: 'Ibuprofeno 400mg', cantidad: 300, precioUnitario: '$1,800' },
    ],
  },
  {
    id: 2,
    codigo: 'COM-002',
    fechaSolicitud: '2024-11-03',
    descripcion: 'Entrega directa en sede administrativa',
    proveedor: 'Suministros ABC Ltda.',
    estado: 'En proceso',
    monto: '$1,850,000',
    items: [
      { producto: 'Amoxicilina 500mg', cantidad: 400, precioUnitario: '$2,500' },
    ],
  },
  {
    id: 3,
    codigo: 'COM-003',
    fechaSolicitud: '2024-11-05',
    descripcion: 'Recoger en almacén central del proveedor',
    proveedor: 'Importadora Global S.A.S.',
    estado: 'En proceso',
    monto: '$3,200,000',
    items: [
      { producto: 'Losartán 50mg', cantidad: 600, precioUnitario: '$2,000' },
      { producto: 'Metformina 850mg', cantidad: 400, precioUnitario: '$1,500' },
    ],
  },
  {
    id: 4,
    codigo: 'COM-004',
    fechaSolicitud: '2024-10-28',
    descripcion: 'Entrega en Bodega Secundaria',
    proveedor: 'Comercializadora del Pacífico',
    estado: 'Entregado',
    monto: '$1,600,000',
    items: [
      { producto: 'Acetaminofén 500mg', cantidad: 350, precioUnitario: '$1,100' },
    ],
  },
  {
    id: 5,
    codigo: 'COMP-005',
    fechaSolicitud: '2024-11-07',
    descripcion: 'Recoger en punto de distribución - Centro',
    proveedor: 'Juan Carlos Distribuidor',
    estado: 'En proceso',
    monto: '$980,000',
    items: [
      { producto: 'Aspirina 100mg', cantidad: 200, precioUnitario: '$900' },
    ],
  },
];

interface ComprasProps {
  triggerCreate?: number;
  triggerCreateRemision?: number;
}

export default function Compras({ triggerCreate, triggerCreateRemision }: ComprasProps) {
  const [activeTab, setActiveTab] = useState('compras');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterFecha, setFilterFecha] = useState('');
  const [filterNumSolicitud, setFilterNumSolicitud] = useState('');
  const [filterEstado, setFilterEstado] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCompra, setSelectedCompra] = useState<any>(null);
  const lastTriggerRef = useRef<number>(triggerCreate || 0);
  const lastTriggerRemisionRef = useRef<number>(triggerCreateRemision || 0);
  const [triggerCreateRemisionInternal, setTriggerCreateRemisionInternal] = useState(0);

  // Estados para el formulario de creación de compra
  const [formData, setFormData] = useState({
    proveedor: '',
    terminosPago: '',
    descripcion: '',
  });
  const [selectedProducto, setSelectedProducto] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [productosAgregados, setProductosAgregados] = useState<any[]>([]);

  // Lista de productos disponibles (los mismos de Existencias)
  const productosDisponibles = [
    { id: 1, nombre: 'Paracetamol 500mg', iva: 0 },
    { id: 2, nombre: 'Ibuprofeno 400mg', iva: 0 },
    { id: 3, nombre: 'Amoxicilina 500mg', iva: 12 },
    { id: 4, nombre: 'Losartán 50mg', iva: 0 },
    { id: 5, nombre: 'Metformina 850mg', iva: 0 },
    { id: 6, nombre: 'Acetaminofén 500mg', iva: 0 },
    { id: 7, nombre: 'Aspirina 100mg', iva: 0 },
  ];

  // Observar el trigger para abrir el modal de crear compra
  useEffect(() => {
    if (triggerCreate && triggerCreate > lastTriggerRef.current) {
      lastTriggerRef.current = triggerCreate;
      setActiveTab('compras');
      setShowCreateModal(true);
    }
  }, [triggerCreate]);

  // Observar el trigger para abrir el modal de crear remisión
  useEffect(() => {
    if (triggerCreateRemision && triggerCreateRemision > lastTriggerRemisionRef.current) {
      lastTriggerRemisionRef.current = triggerCreateRemision;
      setActiveTab('remisiones');
      setTimeout(() => {
        setTriggerCreateRemisionInternal(prev => prev + 1);
      }, 100);
    }
  }, [triggerCreateRemision]);

  // Filtrar compras
  const filteredCompras = comprasData.filter((compra) => {
    const matchSearch = 
      compra.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      compra.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
      compra.proveedor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchEstado = filterEstado === 'all' || compra.estado === filterEstado;
    const matchNumSolicitud = filterNumSolicitud === '' || compra.codigo.toLowerCase().includes(filterNumSolicitud.toLowerCase());
    const matchFecha = filterFecha === '' || compra.fechaSolicitud === filterFecha;

    return matchSearch && matchEstado && matchNumSolicitud && matchFecha;
  });

  const handleView = (compra: any) => {
    setSelectedCompra(compra);
    setShowViewModal(true);
  };

  const handleEdit = (compra: any) => {
    setSelectedCompra(compra);
    setShowEditModal(true);
  };

  const handleDelete = (compra: any) => {
    setSelectedCompra(compra);
    setShowDeleteModal(true);
  };

  const getEstadoBadge = (estado: string) => {
    const styles = {
      'En proceso': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'Entregado': 'bg-green-100 text-green-800 border-green-200',
    };
    return styles[estado as keyof typeof styles] || 'bg-gray-100 text-gray-800';
  };

  // Generar código automático para nueva compra
  const generarCodigoCompra = () => {
    const ultimoCodigo = comprasData.length > 0 ? comprasData[comprasData.length - 1].codigo : 'COM-000';
    const numero = parseInt(ultimoCodigo.split('-')[1]) + 1;
    return `COM-${String(numero).padStart(3, '0')}`;
  };

  // Obtener fecha actual
  const getFechaActual = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  // Agregar producto a la lista
  const handleAgregarProducto = () => {
    if (!selectedProducto || !cantidad || parseInt(cantidad) <= 0) {
      alert('Por favor seleccione un producto y una cantidad válida');
      return;
    }

    const producto = productosDisponibles.find(p => p.nombre === selectedProducto);
    if (!producto) return;

    const nuevoProducto = {
      id: productosAgregados.length + 1,
      nombre: producto.nombre,
      cantidad: parseInt(cantidad),
      iva: producto.iva,
    };

    setProductosAgregados([...productosAgregados, nuevoProducto]);
    setSelectedProducto('');
    setCantidad('');
  };

  // Eliminar producto de la lista
  const handleEliminarProducto = (id: number) => {
    setProductosAgregados(productosAgregados.filter(p => p.id !== id));
  };

  // Limpiar formulario de compra
  const limpiarFormularioCompra = () => {
    setFormData({
      proveedor: '',
      terminosPago: '',
      descripcion: '',
    });
    setProductosAgregados([]);
    setSelectedProducto('');
    setCantidad('');
  };

  // Manejar guardar compra
  const handleGuardarCompra = () => {
    if (!formData.proveedor || !formData.terminosPago || productosAgregados.length === 0) {
      alert('Por favor complete todos los campos obligatorios y agregue al menos un producto');
      return;
    }
    
    // Aquí iría la lógica para guardar la compra
    alert('Compra creada exitosamente');
    setShowCreateModal(false);
    limpiarFormularioCompra();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="mb-2">Compras</h1>
        <p className="text-gray-600">
          Gestión de órdenes de compra y remisiones a proveedores
        </p>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2 bg-gray-100">
          <TabsTrigger 
            value="compras" 
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
          >
            <ShoppingCart className="mr-2" size={18} />
            Órdenes de Compra
          </TabsTrigger>
          <TabsTrigger 
            value="remisiones"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
          >
            <FileText className="mr-2" size={18} />
            Remisiones
          </TabsTrigger>
        </TabsList>

        {/* Tab de Compras */}
        <TabsContent value="compras" className="space-y-6 mt-6">
          {/* Filters and Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Búsqueda */}
              <div className="lg:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <Input
                    type="text"
                    placeholder="Buscar por código, descripción o proveedor..."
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
                    <SelectItem value="En proceso">En proceso</SelectItem>
                    <SelectItem value="Entregado">Entregado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Filtro por Número de Solicitud */}
              <div>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <Input
                    type="text"
                    placeholder="Filtrar por código..."
                    value={filterNumSolicitud}
                    onChange={(e) => setFilterNumSolicitud(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </div>

            {/* Filtro por Fecha y Botón Crear */}
            <div className="mt-4 flex flex-col md:flex-row gap-4 justify-between">
              <div className="w-full md:w-64">
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <Input
                    type="date"
                    value={filterFecha}
                    onChange={(e) => setFilterFecha(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Button 
                onClick={() => setShowCreateModal(true)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus size={20} className="mr-2" />
                Crear Compra
              </Button>
            </div>
          </div>

          {/* Tabla de Compras */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">#</TableHead>
                    <TableHead>Código de Compra</TableHead>
                    <TableHead>Fecha de Solicitud</TableHead>
                    <TableHead>Descripción</TableHead>
                    <TableHead>Proveedor</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCompras.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                        No se encontraron compras
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredCompras.map((compra, index) => (
                      <TableRow key={compra.id}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell className="text-blue-600">{compra.codigo}</TableCell>
                        <TableCell>{compra.fechaSolicitud}</TableCell>
                        <TableCell className="max-w-xs truncate text-gray-600">
                          {compra.descripcion}
                        </TableCell>
                        <TableCell>{compra.proveedor}</TableCell>
                        <TableCell>
                          <Badge className={getEstadoBadge(compra.estado)}>
                            {compra.estado}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleView(compra)}
                              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                            >
                              <Eye size={18} />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEdit(compra)}
                              className="text-green-600 hover:text-green-700 hover:bg-green-50"
                            >
                              <Edit size={18} />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(compra)}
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
        </TabsContent>

        {/* Tab de Remisiones */}
        <TabsContent value="remisiones" className="mt-6">
          <RemisionesCompra triggerCreate={triggerCreateRemisionInternal} />
        </TabsContent>
      </Tabs>

      {/* Modal Ver Detalles */}
      <Dialog open={showViewModal} onOpenChange={setShowViewModal}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Detalles de la Compra</DialogTitle>
            <DialogDescription>
              Información completa de la orden de compra
            </DialogDescription>
          </DialogHeader>
          {selectedCompra && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-600">Código de Compra</Label>
                  <p className="mt-1">{selectedCompra.codigo}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Fecha de Solicitud</Label>
                  <p className="mt-1">{selectedCompra.fechaSolicitud}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Proveedor</Label>
                  <p className="mt-1">{selectedCompra.proveedor}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Estado</Label>
                  <p className="mt-1">
                    <Badge className={getEstadoBadge(selectedCompra.estado)}>
                      {selectedCompra.estado}
                    </Badge>
                  </p>
                </div>
                <div>
                  <Label className="text-gray-600">Monto Total</Label>
                  <p className="mt-1 text-green-600">{selectedCompra.monto}</p>
                </div>
                <div className="col-span-2">
                  <Label className="text-gray-600">Descripción</Label>
                  <p className="mt-1">{selectedCompra.descripcion}</p>
                </div>
              </div>

              <div>
                <Label className="text-gray-600 mb-2 block">Items de la Compra</Label>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Producto</TableHead>
                        <TableHead>Cantidad</TableHead>
                        <TableHead>Precio Unitario</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedCompra.items.map((item: any, index: number) => (
                        <TableRow key={index}>
                          <TableCell>{item.producto}</TableCell>
                          <TableCell>{item.cantidad}</TableCell>
                          <TableCell>{item.precioUnitario}</TableCell>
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

      {/* Modal Crear/Editar Compra */}
      <Dialog open={showCreateModal || showEditModal} onOpenChange={(open) => {
        if (!open) {
          setShowCreateModal(false);
          setShowEditModal(false);
          limpiarFormularioCompra();
        }
      }}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {showCreateModal ? 'Crear Nueva Compra' : 'Editar Compra'}
            </DialogTitle>
            <DialogDescription>
              {showCreateModal ? 'Complete los datos de la nueva compra y agregue los productos' : 'Modifique los datos de la compra'}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* Información de la Compra */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="nSolicitud" className="text-gray-700">N° Solicitud</Label>
                <Input 
                  id="nSolicitud" 
                  value={generarCodigoCompra()} 
                  disabled 
                  className="bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <Label htmlFor="fechaSolicitud" className="text-gray-700">F. Solicitud</Label>
                <Input 
                  id="fechaSolicitud" 
                  type="date" 
                  value={getFechaActual()} 
                  disabled 
                  className="bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <Label htmlFor="proveedorCompra" className="text-gray-700">Proveedor</Label>
                <Select 
                  value={formData.proveedor} 
                  onValueChange={(value) => setFormData({...formData, proveedor: value})}
                >
                  <SelectTrigger id="proveedorCompra">
                    <SelectValue placeholder="Seleccione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Distribuidora del Norte S.A.">Distribuidora del Norte S.A.</SelectItem>
                    <SelectItem value="Suministros ABC Ltda.">Suministros ABC Ltda.</SelectItem>
                    <SelectItem value="Importadora Global S.A.S.">Importadora Global S.A.S.</SelectItem>
                    <SelectItem value="Comercializadora del Pacífico">Comercializadora del Pacífico</SelectItem>
                    <SelectItem value="Juan Carlos Distribuidor">Juan Carlos Distribuidor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="terminosPago" className="text-gray-700">Términos de pago</Label>
                <Input 
                  id="terminosPago" 
                  placeholder="Ej: Efectivo" 
                  value={formData.terminosPago}
                  onChange={(e) => setFormData({...formData, terminosPago: e.target.value})}
                />
              </div>
            </div>

            {/* Descripción */}
            <div>
              <Label htmlFor="descripcionCompra" className="text-gray-700">Descripción</Label>
              <Textarea 
                id="descripcionCompra" 
                placeholder="Para recoger en Agro..." 
                value={formData.descripcion}
                onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
                rows={3}
                className="resize-none"
              />
            </div>

            {/* Seleccionar Producto */}
            <div className="border-t pt-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                <div className="md:col-span-1">
                  <Label htmlFor="seleccionarProducto" className="text-gray-700">Seleccione producto</Label>
                  <Select value={selectedProducto} onValueChange={setSelectedProducto}>
                    <SelectTrigger id="seleccionarProducto">
                      <SelectValue placeholder="Seleccione" />
                    </SelectTrigger>
                    <SelectContent>
                      {productosDisponibles.map((producto) => (
                        <SelectItem key={producto.id} value={producto.nombre}>
                          {producto.nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="cantidadProducto" className="text-gray-700">Cantidad</Label>
                  <Input 
                    id="cantidadProducto" 
                    type="number" 
                    placeholder="0" 
                    value={cantidad}
                    onChange={(e) => setCantidad(e.target.value)}
                    min="1"
                  />
                </div>
                <div>
                  <Button 
                    onClick={handleAgregarProducto}
                    className="bg-green-600 hover:bg-green-700 w-full"
                  >
                    <Plus size={18} className="mr-2" />
                    Agregar
                  </Button>
                </div>
              </div>
            </div>

            {/* Tabla de Productos Agregados */}
            {productosAgregados.length > 0 && (
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="w-12">#</TableHead>
                      <TableHead>Nombre</TableHead>
                      <TableHead className="text-center">Cantidad</TableHead>
                      <TableHead className="text-center">IVA</TableHead>
                      <TableHead className="text-center w-20">Acción</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productosAgregados.map((producto, index) => (
                      <TableRow key={producto.id}>
                        <TableCell className="text-gray-600">{String(index + 1).padStart(2, '0')}</TableCell>
                        <TableCell className="text-gray-900">{producto.nombre}</TableCell>
                        <TableCell className="text-center text-gray-900">{producto.cantidad}</TableCell>
                        <TableCell className="text-center text-gray-900">{producto.iva}</TableCell>
                        <TableCell className="text-center">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEliminarProducto(producto.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 size={18} />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {productosAgregados.length === 0 && (
              <div className="border border-dashed border-gray-300 rounded-lg p-8 text-center">
                <p className="text-gray-500">No hay productos agregados. Seleccione un producto y haga clic en "Agregar"</p>
              </div>
            )}
          </div>

          <DialogFooter className="gap-2">
            <Button 
              variant="outline" 
              onClick={() => {
                setShowCreateModal(false);
                setShowEditModal(false);
                limpiarFormularioCompra();
              }}
              className="border-gray-300"
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleGuardarCompra}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Guardar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Eliminar */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Eliminar Compra</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea eliminar esta compra? Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          {selectedCompra && (
            <div className="py-4">
              <p className="text-gray-900">
                Compra: <span className="text-blue-600">{selectedCompra.codigo}</span>
              </p>
              <p className="text-gray-600 text-sm">
                Proveedor: {selectedCompra.proveedor}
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