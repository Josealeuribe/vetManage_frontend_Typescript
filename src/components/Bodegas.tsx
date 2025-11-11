import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Plus, Edit, Trash2, MapPin } from 'lucide-react';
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
import { toast } from 'sonner';

// Datos de bodegas
const bodegasData = [
  {
    id: 1,
    codigo: 'BOD-001',
    nombre: 'Bodega Central',
    ubicacion: 'Bogotá',
    direccion: 'Calle 100 # 15-20',
    telefono: '601-234-5678',
    responsable: 'Carlos Martínez',
    capacidad: '5000 m²',
  },
  {
    id: 2,
    codigo: 'BOD-002',
    nombre: 'Bodega Norte',
    ubicacion: 'Medellín',
    direccion: 'Carrera 50 # 80-45',
    telefono: '604-567-8901',
    responsable: 'María López',
    capacidad: '3500 m²',
  },
  {
    id: 3,
    codigo: 'BOD-003',
    nombre: 'Bodega Sur',
    ubicacion: 'Cali',
    direccion: 'Avenida 6 # 25-30',
    telefono: '602-890-1234',
    responsable: 'Juan Rodríguez',
    capacidad: '4000 m²',
  },
  {
    id: 4,
    codigo: 'BOD-004',
    nombre: 'Bodega Atlántico',
    ubicacion: 'Barranquilla',
    direccion: 'Calle 72 # 45-67',
    telefono: '605-345-6789',
    responsable: 'Ana Gutiérrez',
    capacidad: '2800 m²',
  },
];

export default function Bodegas() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBodega, setSelectedBodega] = useState<any>(null);

  // Estado para el formulario
  const [formData, setFormData] = useState({
    codigo: '',
    nombre: '',
    ubicacion: '',
    direccion: '',
    telefono: '',
    responsable: '',
    capacidad: '',
  });

  // Filtrar bodegas
  const filteredBodegas = bodegasData.filter((bodega) => {
    const matchSearch = 
      bodega.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bodega.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bodega.ubicacion.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bodega.direccion.toLowerCase().includes(searchTerm.toLowerCase());

    return matchSearch;
  });

  const handleEdit = (bodega: any) => {
    setSelectedBodega(bodega);
    setFormData({
      codigo: bodega.codigo,
      nombre: bodega.nombre,
      ubicacion: bodega.ubicacion,
      direccion: bodega.direccion,
      telefono: bodega.telefono,
      responsable: bodega.responsable,
      capacidad: bodega.capacidad,
    });
    setShowEditModal(true);
  };

  const handleDelete = (bodega: any) => {
    setSelectedBodega(bodega);
    setShowDeleteModal(true);
  };

  const handleCreateBodega = () => {
    // Aquí iría la lógica para crear una nueva bodega
    toast.success('Bodega creada exitosamente');
    setShowCreateModal(false);
    setFormData({
      codigo: '',
      nombre: '',
      ubicacion: '',
      direccion: '',
      telefono: '',
      responsable: '',
      capacidad: '',
    });
  };

  const handleUpdateBodega = () => {
    // Aquí iría la lógica para actualizar la bodega
    toast.success('Bodega actualizada exitosamente');
    setShowEditModal(false);
  };

  const handleDeleteConfirm = () => {
    // Aquí iría la lógica para eliminar la bodega
    toast.success('Bodega eliminada exitosamente');
    setShowDeleteModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900">Gestión de Bodegas</h2>
        <p className="text-gray-500 mt-1">Administra las bodegas y centros de distribución</p>
      </div>

      {/* Búsqueda y Acciones */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Barra de búsqueda */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <Input
              type="text"
              placeholder="Buscar por código, nombre, ubicación o dirección..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <Button
            onClick={() => {
              setSelectedBodega(null);
              setShowCreateModal(true);
            }}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
          >
            <Plus className="mr-2" size={20} />
            Crear Bodega
          </Button>
        </div>
      </div>

      {/* Tabla de Bodegas */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="w-12">#</TableHead>
                <TableHead>Nombre de la Bodega</TableHead>
                <TableHead>Ubicación</TableHead>
                <TableHead>Dirección</TableHead>
                <TableHead className="text-center">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBodegas.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                    No se encontraron bodegas
                  </TableCell>
                </TableRow>
              ) : (
                filteredBodegas.map((bodega, index) => (
                  <TableRow key={bodega.id} className="hover:bg-gray-50">
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{bodega.nombre}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-gray-400" />
                        {bodega.ubicacion}
                      </div>
                    </TableCell>
                    <TableCell>{bodega.direccion}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(bodega)}
                          className="text-green-600 hover:text-green-700 hover:bg-green-50"
                        >
                          <Edit size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(bodega)}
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

      {/* Modal Crear Bodega */}
      <Dialog open={showCreateModal} onOpenChange={(open) => {
        if (!open) {
          setShowCreateModal(false);
          setFormData({
            codigo: '',
            nombre: '',
            ubicacion: '',
            direccion: '',
            telefono: '',
            responsable: '',
            capacidad: '',
          });
        } else {
          setShowCreateModal(true);
        }
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Crear Nueva Bodega</DialogTitle>
            <DialogDescription>
              Completa los datos para crear una nueva bodega
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="codigo">Código *</Label>
                <Input
                  id="codigo"
                  placeholder="BOD-005"
                  value={formData.codigo}
                  onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="nombre">Nombre de la Bodega *</Label>
                <Input
                  id="nombre"
                  placeholder="Bodega Oriente"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="ubicacion">Ubicación (Ciudad) *</Label>
                <Input
                  id="ubicacion"
                  placeholder="Bucaramanga"
                  value={formData.ubicacion}
                  onChange={(e) => setFormData({ ...formData, ubicacion: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="direccion">Dirección *</Label>
                <Input
                  id="direccion"
                  placeholder="Calle 35 # 20-15"
                  value={formData.direccion}
                  onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="telefono">Teléfono</Label>
                <Input
                  id="telefono"
                  placeholder="607-123-4567"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="responsable">Responsable</Label>
                <Input
                  id="responsable"
                  placeholder="Nombre del responsable"
                  value={formData.responsable}
                  onChange={(e) => setFormData({ ...formData, responsable: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="capacidad">Capacidad</Label>
                <Input
                  id="capacidad"
                  placeholder="3000 m²"
                  value={formData.capacidad}
                  onChange={(e) => setFormData({ ...formData, capacidad: e.target.value })}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreateBodega} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
              Crear Bodega
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Editar Bodega */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Editar Bodega</DialogTitle>
            <DialogDescription>
              Modifica los datos de la bodega {selectedBodega?.nombre}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-codigo">Código *</Label>
                <Input
                  id="edit-codigo"
                  value={formData.codigo}
                  onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-nombre">Nombre de la Bodega *</Label>
                <Input
                  id="edit-nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-ubicacion">Ubicación (Ciudad) *</Label>
                <Input
                  id="edit-ubicacion"
                  value={formData.ubicacion}
                  onChange={(e) => setFormData({ ...formData, ubicacion: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-direccion">Dirección *</Label>
                <Input
                  id="edit-direccion"
                  value={formData.direccion}
                  onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-telefono">Teléfono</Label>
                <Input
                  id="edit-telefono"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-responsable">Responsable</Label>
                <Input
                  id="edit-responsable"
                  value={formData.responsable}
                  onChange={(e) => setFormData({ ...formData, responsable: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="edit-capacidad">Capacidad</Label>
                <Input
                  id="edit-capacidad"
                  value={formData.capacidad}
                  onChange={(e) => setFormData({ ...formData, capacidad: e.target.value })}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleUpdateBodega} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
              Guardar Cambios
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Eliminar Bodega */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Eliminar Bodega</DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que deseas eliminar la bodega {selectedBodega?.nombre}?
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