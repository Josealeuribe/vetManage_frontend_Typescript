import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Eye, Calendar } from 'lucide-react';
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

// Datos de ejemplo de traslados
const trasladosData = [
  {
    id: 1,
    numeroTraslado: 'TRA-001',
    bodegaOrigen: 'Bodega Principal',
    bodegaDestino: 'Bodega Secundaria',
    fecha: '2024-11-05',
    nota: 'Traslado urgente por falta de stock en bodega secundaria',
    estado: 'Confirmado',
    productos: [
      { nombre: 'Paracetamol 500mg', cantidad: 100 },
      { nombre: 'Ibuprofeno 400mg', cantidad: 50 },
    ],
  },
  {
    id: 2,
    numeroTraslado: 'TRA-002',
    bodegaOrigen: 'Bodega Norte',
    bodegaDestino: 'Bodega Principal',
    fecha: '2024-11-07',
    nota: 'Redistribución de inventario mensual',
    estado: 'Pendiente',
    productos: [
      { nombre: 'Amoxicilina 500mg', cantidad: 200 },
    ],
  },
  {
    id: 3,
    numeroTraslado: 'TRA-003',
    bodegaOrigen: 'Bodega Sur',
    bodegaDestino: 'Bodega Norte',
    fecha: '2024-11-08',
    nota: 'Traslado de productos de baja rotación',
    estado: 'Anulado',
    productos: [
      { nombre: 'Losartán 50mg', cantidad: 75 },
      { nombre: 'Metformina 850mg', cantidad: 80 },
    ],
  },
  {
    id: 4,
    numeroTraslado: 'TRA-004',
    bodegaOrigen: 'Bodega Principal',
    bodegaDestino: 'Bodega Sur',
    fecha: '2024-11-09',
    nota: 'Preparación para temporada alta',
    estado: 'Confirmado',
    productos: [
      { nombre: 'Acetaminofén 500mg', cantidad: 150 },
    ],
  },
  {
    id: 5,
    numeroTraslado: 'TRA-005',
    bodegaOrigen: 'Bodega Secundaria',
    bodegaDestino: 'Bodega Principal',
    fecha: '2024-11-10',
    nota: 'Centralización de inventario',
    estado: 'Pendiente',
    productos: [
      { nombre: 'Aspirina 100mg', cantidad: 120 },
      { nombre: 'Paracetamol 500mg', cantidad: 90 },
    ],
  },
];

export default function Traslados() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('all');
  const [filterFecha, setFilterFecha] = useState('');
  const [filterBodega, setFilterBodega] = useState('all');
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedTraslado, setSelectedTraslado] = useState<any>(null);

  // Filtrar traslados
  const filteredTraslados = trasladosData.filter((traslado) => {
    const matchSearch = 
      traslado.numeroTraslado.toLowerCase().includes(searchTerm.toLowerCase()) ||
      traslado.bodegaOrigen.toLowerCase().includes(searchTerm.toLowerCase()) ||
      traslado.bodegaDestino.toLowerCase().includes(searchTerm.toLowerCase()) ||
      traslado.nota.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchEstado = filterEstado === 'all' || traslado.estado === filterEstado;
    const matchFecha = filterFecha === '' || traslado.fecha === filterFecha;
    const matchBodega = filterBodega === 'all' || 
                        traslado.bodegaOrigen === filterBodega || 
                        traslado.bodegaDestino === filterBodega;

    return matchSearch && matchEstado && matchFecha && matchBodega;
  });

  const handleView = (traslado: any) => {
    setSelectedTraslado(traslado);
    setShowViewModal(true);
  };

  const getEstadoBadge = (estado: string) => {
    const styles = {
      'Pendiente': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'Confirmado': 'bg-green-100 text-green-800 border-green-200',
      'Anulado': 'bg-red-100 text-red-800 border-red-200',
    };
    return styles[estado as keyof typeof styles] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="mb-2">Traslados</h1>
        <p className="text-gray-600">
          Gestión de traslados entre bodegas
        </p>
      </div>

      {/* Búsqueda y Filtros */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
        {/* Barra de búsqueda */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <Input
            type="text"
            placeholder="Buscar por número, bodega o nota..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label className="text-sm">Estado</Label>
            <Select value={filterEstado} onValueChange={setFilterEstado}>
              <SelectTrigger>
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="Pendiente">Pendiente</SelectItem>
                <SelectItem value="Confirmado">Confirmado</SelectItem>
                <SelectItem value="Anulado">Anulado</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-sm">Fecha</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
              <Input
                type="date"
                value={filterFecha}
                onChange={(e) => setFilterFecha(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <div>
            <Label className="text-sm">Bodega</Label>
            <Select value={filterBodega} onValueChange={setFilterBodega}>
              <SelectTrigger>
                <SelectValue placeholder="Todas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="Bodega Principal">Bodega Principal</SelectItem>
                <SelectItem value="Bodega Secundaria">Bodega Secundaria</SelectItem>
                <SelectItem value="Bodega Norte">Bodega Norte</SelectItem>
                <SelectItem value="Bodega Sur">Bodega Sur</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Tabla de Traslados */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="w-12">#</TableHead>
                <TableHead>N° Traslado</TableHead>
                <TableHead>Bodega Origen</TableHead>
                <TableHead>Bodega Destino</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Nota</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-center">Acción</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTraslados.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center text-gray-500 py-8">
                    No se encontraron traslados
                  </TableCell>
                </TableRow>
              ) : (
                filteredTraslados.map((traslado, index) => (
                  <TableRow key={traslado.id} className="hover:bg-gray-50">
                    <TableCell>{index + 1}</TableCell>
                    <TableCell className="text-blue-600">{traslado.numeroTraslado}</TableCell>
                    <TableCell>{traslado.bodegaOrigen}</TableCell>
                    <TableCell>{traslado.bodegaDestino}</TableCell>
                    <TableCell>{traslado.fecha}</TableCell>
                    <TableCell className="max-w-xs truncate">{traslado.nota}</TableCell>
                    <TableCell>
                      <Badge className={getEstadoBadge(traslado.estado)}>
                        {traslado.estado}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleView(traslado)}
                        className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                      >
                        <Eye size={18} />
                      </Button>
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
            <DialogTitle>Detalles del Traslado</DialogTitle>
            <DialogDescription>
              Información completa del traslado {selectedTraslado?.numeroTraslado}
            </DialogDescription>
          </DialogHeader>
          {selectedTraslado && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-500 text-sm">Número de Traslado</Label>
                  <p className="mt-1">{selectedTraslado.numeroTraslado}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Estado</Label>
                  <div className="mt-1">
                    <Badge className={getEstadoBadge(selectedTraslado.estado)}>
                      {selectedTraslado.estado}
                    </Badge>
                  </div>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Bodega Origen</Label>
                  <p className="mt-1">{selectedTraslado.bodegaOrigen}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Bodega Destino</Label>
                  <p className="mt-1">{selectedTraslado.bodegaDestino}</p>
                </div>
                <div>
                  <Label className="text-gray-500 text-sm">Fecha</Label>
                  <p className="mt-1">{selectedTraslado.fecha}</p>
                </div>
              </div>
              <div>
                <Label className="text-gray-500 text-sm">Nota</Label>
                <p className="mt-1">{selectedTraslado.nota}</p>
              </div>
              <div>
                <Label className="text-gray-500 text-sm">Productos Trasladados</Label>
                <div className="mt-2 border border-gray-200 rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead>Producto</TableHead>
                        <TableHead className="text-right">Cantidad</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedTraslado.productos.map((producto: any, index: number) => (
                        <TableRow key={index}>
                          <TableCell>{producto.nombre}</TableCell>
                          <TableCell className="text-right">{producto.cantidad}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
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
    </div>
  );
}
