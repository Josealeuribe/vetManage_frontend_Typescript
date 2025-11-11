import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Plus, Eye, ChevronDown, ChevronRight, Package, TrendingUp, ArrowRightLeft } from 'lucide-react';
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
const productosData = [
  {
    id: 1,
    nombre: 'Paracetamol 500mg',
    categoria: 'Analgésicos',
    lotes: [
      { lote: 'L001-2024', cantidad: 150, vencimiento: '2025-12-31', bodega: 'Bodega Principal' },
      { lote: 'L002-2024', cantidad: 200, vencimiento: '2026-03-15', bodega: 'Bodega Secundaria' },
    ],
  },
  {
    id: 2,
    nombre: 'Ibuprofeno 400mg',
    categoria: 'Antiinflamatorios',
    lotes: [
      { lote: 'L003-2024', cantidad: 180, vencimiento: '2025-09-20', bodega: 'Bodega Principal' },
      { lote: 'L004-2024', cantidad: 120, vencimiento: '2026-01-10', bodega: 'Bodega Norte' },
      { lote: 'L005-2024', cantidad: 90, vencimiento: '2025-11-05', bodega: 'Bodega Secundaria' },
    ],
  },
  {
    id: 3,
    nombre: 'Amoxicilina 500mg',
    categoria: 'Antibióticos',
    lotes: [
      { lote: 'L006-2024', cantidad: 250, vencimiento: '2025-08-30', bodega: 'Bodega Principal' },
      { lote: 'L007-2024', cantidad: 175, vencimiento: '2026-02-28', bodega: 'Bodega Sur' },
    ],
  },
  {
    id: 4,
    nombre: 'Losartán 50mg',
    categoria: 'Antihipertensivos',
    lotes: [
      { lote: 'L008-2024', cantidad: 300, vencimiento: '2026-06-15', bodega: 'Bodega Principal' },
    ],
  },
  {
    id: 5,
    nombre: 'Metformina 850mg',
    categoria: 'Antidiabéticos',
    lotes: [
      { lote: 'L009-2024', cantidad: 220, vencimiento: '2025-10-12', bodega: 'Bodega Norte' },
      { lote: 'L010-2024', cantidad: 160, vencimiento: '2026-04-20', bodega: 'Bodega Principal' },
    ],
  },
];

interface ExistenciasProps {
  triggerCreateProducto?: number;
  triggerCreateExistencia?: number;
  triggerTrasladarProducto?: number;
}

export default function Existencias({ triggerCreateProducto, triggerCreateExistencia, triggerTrasladarProducto }: ExistenciasProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterFecha, setFilterFecha] = useState('all');
  const [filterLote, setFilterLote] = useState('');
  const [filterProducto, setFilterProducto] = useState('all');
  const [filterBodega, setFilterBodega] = useState('all');
  const [expandedRows, setExpandedRows] = useState<number[]>([]);
  const [showCreateProductModal, setShowCreateProductModal] = useState(false);
  const [showCreateExistenciaModal, setShowCreateExistenciaModal] = useState(false);
  const [showTrasladarModal, setShowTrasladarModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedProducto, setSelectedProducto] = useState<any>(null);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const lastTriggerProductoRef = useRef<number>(triggerCreateProducto || 0);
  const lastTriggerExistenciaRef = useRef<number>(triggerCreateExistencia || 0);
  const lastTriggerTrasladarRef = useRef<number>(triggerTrasladarProducto || 0);

  // Escuchar triggers del sidebar
  useEffect(() => {
    if (triggerCreateProducto && triggerCreateProducto > lastTriggerProductoRef.current) {
      lastTriggerProductoRef.current = triggerCreateProducto;
      setShowCreateProductModal(true);
    }
  }, [triggerCreateProducto]);

  useEffect(() => {
    if (triggerCreateExistencia && triggerCreateExistencia > lastTriggerExistenciaRef.current) {
      lastTriggerExistenciaRef.current = triggerCreateExistencia;
      setShowCreateExistenciaModal(true);
    }
  }, [triggerCreateExistencia]);

  useEffect(() => {
    if (triggerTrasladarProducto && triggerTrasladarProducto > lastTriggerTrasladarRef.current) {
      lastTriggerTrasladarRef.current = triggerTrasladarProducto;
      setShowTrasladarModal(true);
    }
  }, [triggerTrasladarProducto]);

  // Filtrar productos
  const filteredProductos = productosData.filter((producto) => {
    const matchSearch = 
      producto.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      producto.categoria.toLowerCase().includes(searchTerm.toLowerCase());

    const matchProducto = filterProducto === 'all' || producto.nombre === filterProducto;
    const matchBodega = filterBodega === 'all' || producto.lotes.some(lote => lote.bodega === filterBodega);
    const matchLote = filterLote === '' || producto.lotes.some(lote => lote.lote.toLowerCase().includes(filterLote.toLowerCase()));

    return matchSearch && matchProducto && matchBodega && matchLote;
  });

  const toggleExpand = (id: number) => {
    setExpandedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const handleView = (producto: any) => {
    setSelectedProducto(producto);
    setShowViewModal(true);
  };

  // Calcular cantidad total de un producto
  const getTotalCantidad = (lotes: any[]) => {
    return lotes.reduce((sum, lote) => sum + lote.cantidad, 0);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="mb-2">Existencias</h1>
        <p className="text-gray-600">
          Gestión de inventario y existencias de productos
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
                placeholder="Buscar por nombre o categoría..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Filtro por Producto */}
          <div>
            <Select value={filterProducto} onValueChange={setFilterProducto}>
              <SelectTrigger>
                <SelectValue placeholder="Todos los productos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los productos</SelectItem>
                {productosData.map((producto) => (
                  <SelectItem key={producto.id} value={producto.nombre}>
                    {producto.nombre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Filtro por Bodega */}
          <div>
            <Select value={filterBodega} onValueChange={setFilterBodega}>
              <SelectTrigger>
                <SelectValue placeholder="Todas las bodegas" />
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

          {/* Filtro por Lote */}
          <div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Filtrar por lote..."
                value={filterLote}
                onChange={(e) => setFilterLote(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        {/* Botones de Acción */}
        <div className="mt-4 flex flex-wrap gap-3">
          <Button 
            onClick={() => {
              setSelectedProduct(null);
              setShowCreateProductModal(true);
            }}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <Package size={20} className="mr-2" />
            Crear Producto
          </Button>
          <Button 
            onClick={() => setShowCreateExistenciaModal(true)}
            className="bg-green-600 hover:bg-green-700"
          >
            <TrendingUp size={20} className="mr-2" />
            Crear Existencia
          </Button>
          <Button 
            onClick={() => setShowTrasladarModal(true)}
            className="bg-purple-600 hover:bg-purple-700"
          >
            <ArrowRightLeft size={20} className="mr-2" />
            Trasladar Producto
          </Button>
        </div>
      </div>

      {/* Tabla de Existencias */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">#</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Total Stock</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProductos.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                    No se encontraron productos
                  </TableCell>
                </TableRow>
              ) : (
                filteredProductos.map((producto, index) => {
                  const isExpanded = expandedRows.includes(producto.id);
                  const totalCantidad = getTotalCantidad(producto.lotes);

                  return (
                    <React.Fragment key={producto.id}>
                      <TableRow className="hover:bg-gray-50">
                        <TableCell>{index + 1}</TableCell>
                        <TableCell className="text-blue-600">{producto.nombre}</TableCell>
                        <TableCell>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-blue-100 text-blue-800">
                            {producto.categoria}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="text-green-600">{totalCantidad} unidades</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleView(producto)}
                              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                            >
                              <Eye size={18} />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleExpand(producto.id)}
                              className="text-gray-600 hover:text-gray-700 hover:bg-gray-100"
                            >
                              {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>

                      {/* Fila Expandible con Detalles de Lotes */}
                      <AnimatePresence>
                        {isExpanded && (
                          <TableRow>
                            <TableCell colSpan={5} className="bg-gray-50 p-0">
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="p-4">
                                  <h4 className="text-sm text-gray-700 mb-3">
                                    Detalles de Lotes - {producto.nombre}
                                  </h4>
                                  <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                                    <Table>
                                      <TableHeader>
                                        <TableRow>
                                          <TableHead className="text-xs">Lote</TableHead>
                                          <TableHead className="text-xs">Cantidad Disponible</TableHead>
                                          <TableHead className="text-xs">Fecha de Vencimiento</TableHead>
                                          <TableHead className="text-xs">Bodega</TableHead>
                                        </TableRow>
                                      </TableHeader>
                                      <TableBody>
                                        {producto.lotes.map((lote: any, loteIndex: number) => (
                                          <TableRow key={loteIndex} className="text-sm">
                                            <TableCell className="text-gray-700">{lote.lote}</TableCell>
                                            <TableCell>
                                              <span className={`${
                                                lote.cantidad < 100 ? 'text-orange-600' : 'text-green-600'
                                              }`}>
                                                {lote.cantidad} unidades
                                              </span>
                                            </TableCell>
                                            <TableCell className="text-gray-600">{lote.vencimiento}</TableCell>
                                            <TableCell>
                                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-purple-100 text-purple-800">
                                                {lote.bodega}
                                              </span>
                                            </TableCell>
                                          </TableRow>
                                        ))}
                                      </TableBody>
                                    </Table>
                                  </div>
                                </div>
                              </motion.div>
                            </TableCell>
                          </TableRow>
                        )}
                      </AnimatePresence>
                    </React.Fragment>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Modal Ver Detalles Completos */}
      <Dialog open={showViewModal} onOpenChange={setShowViewModal}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Detalles del Producto</DialogTitle>
            <DialogDescription>
              Información completa del producto y sus existencias
            </DialogDescription>
          </DialogHeader>
          {selectedProducto && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-600">Nombre del Producto</Label>
                  <p className="mt-1">{selectedProducto.nombre}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Categoría</Label>
                  <p className="mt-1">{selectedProducto.categoria}</p>
                </div>
                <div>
                  <Label className="text-gray-600">Total en Stock</Label>
                  <p className="mt-1 text-green-600">{getTotalCantidad(selectedProducto.lotes)} unidades</p>
                </div>
                <div>
                  <Label className="text-gray-600">Número de Lotes</Label>
                  <p className="mt-1">{selectedProducto.lotes.length} lotes</p>
                </div>
              </div>

              <div>
                <Label className="text-gray-600 mb-2 block">Detalle de Lotes</Label>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Lote</TableHead>
                        <TableHead>Cantidad</TableHead>
                        <TableHead>Vencimiento</TableHead>
                        <TableHead>Bodega</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedProducto.lotes.map((lote: any, index: number) => (
                        <TableRow key={index}>
                          <TableCell>{lote.lote}</TableCell>
                          <TableCell>{lote.cantidad}</TableCell>
                          <TableCell>{lote.vencimiento}</TableCell>
                          <TableCell>{lote.bodega}</TableCell>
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

      {/* Modal Crear Producto */}
      <Dialog open={showCreateProductModal} onOpenChange={setShowCreateProductModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Crear Producto</DialogTitle>
            <DialogDescription>
              Complete los datos del nuevo producto
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="col-span-2">
              <Label htmlFor="nombreProducto">Nombre del Producto</Label>
              <Input id="nombreProducto" placeholder="Ej: Paracetamol 500mg" />
            </div>
            <div>
              <Label htmlFor="categoria">Categoría</Label>
              <Select>
                <SelectTrigger id="categoria">
                  <SelectValue placeholder="Seleccione categoría" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Analgésicos">Analgésicos</SelectItem>
                  <SelectItem value="Antibióticos">Antibióticos</SelectItem>
                  <SelectItem value="Antiinflamatorios">Antiinflamatorios</SelectItem>
                  <SelectItem value="Antihipertensivos">Antihipertensivos</SelectItem>
                  <SelectItem value="Antidiabéticos">Antidiabéticos</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="codigoProducto">Código del Producto</Label>
              <Input id="codigoProducto" placeholder="PRD-XXX" />
            </div>
            <div className="col-span-2">
              <Label htmlFor="descripcion">Descripción</Label>
              <Input id="descripcion" placeholder="Descripción del producto" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateProductModal(false)}>
              Cancelar
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Crear Producto
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Nueva Existencia */}
      <Dialog open={showCreateExistenciaModal} onOpenChange={setShowCreateExistenciaModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Agregar Nueva Existencia</DialogTitle>
            <DialogDescription>
              Registre una nueva entrada de existencias
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="col-span-2">
              <Label htmlFor="productoExistencia">Producto</Label>
              <Select>
                <SelectTrigger id="productoExistencia">
                  <SelectValue placeholder="Seleccione producto" />
                </SelectTrigger>
                <SelectContent>
                  {productosData.map((producto) => (
                    <SelectItem key={producto.id} value={producto.nombre}>
                      {producto.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="loteNuevo">Número de Lote</Label>
              <Input id="loteNuevo" placeholder="L001-2024" />
            </div>
            <div>
              <Label htmlFor="cantidad">Cantidad</Label>
              <Input id="cantidad" type="number" placeholder="100" />
            </div>
            <div>
              <Label htmlFor="vencimiento">Fecha de Vencimiento</Label>
              <Input id="vencimiento" type="date" />
            </div>
            <div>
              <Label htmlFor="bodegaDestino">Bodega</Label>
              <Select>
                <SelectTrigger id="bodegaDestino">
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
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateExistenciaModal(false)}>
              Cancelar
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              Registrar Existencia
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Trasladar */}
      <Dialog open={showTrasladarModal} onOpenChange={setShowTrasladarModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Trasladar Existencias</DialogTitle>
            <DialogDescription>
              Traslade existencias entre bodegas
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="col-span-2">
              <Label htmlFor="productoTraslado">Producto</Label>
              <Select>
                <SelectTrigger id="productoTraslado">
                  <SelectValue placeholder="Seleccione producto" />
                </SelectTrigger>
                <SelectContent>
                  {productosData.map((producto) => (
                    <SelectItem key={producto.id} value={producto.nombre}>
                      {producto.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2">
              <Label htmlFor="loteTraslado">Lote</Label>
              <Select>
                <SelectTrigger id="loteTraslado">
                  <SelectValue placeholder="Seleccione lote" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="L001-2024">L001-2024</SelectItem>
                  <SelectItem value="L002-2024">L002-2024</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="bodegaOrigen">Bodega Origen</Label>
              <Select>
                <SelectTrigger id="bodegaOrigen">
                  <SelectValue placeholder="Desde" />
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
              <Label htmlFor="bodegaDestinoTraslado">Bodega Destino</Label>
              <Select>
                <SelectTrigger id="bodegaDestinoTraslado">
                  <SelectValue placeholder="Hacia" />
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
              <Label htmlFor="cantidadTraslado">Cantidad a Trasladar</Label>
              <Input id="cantidadTraslado" type="number" placeholder="50" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTrasladarModal(false)}>
              Cancelar
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700">
              Confirmar Traslado
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}