import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MapPin, Plus, Trash2, Edit2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

interface Unit {
  id: string;
  name: string;
  location: string;
  code: string;
  created_at: string;
}

export default function Units() {
  const [units, setUnits] = useState<Unit[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    code: "",
  });
  const { toast } = useToast();

  useEffect(() => {
    fetchUnits();
  }, []);

  const fetchUnits = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/units");
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }
      const data = await response.json();
      setUnits(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching units:", error);
      setUnits([]);
      toast({
        title: "Erro",
        description: "Falha ao buscar unidades",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const method = editingId ? "PUT" : "POST";
      const url = editingId ? `/api/units/${editingId}` : "/api/units";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Failed to save unit (${response.status})`);
      }

      toast({
        title: "Sucesso",
        description: editingId ? "Unidade atualizada" : "Unidade criada",
      });

      setFormData({ name: "", location: "", code: "" });
      setEditingId(null);
      setIsDialogOpen(false);
      fetchUnits();
    } catch (error) {
      console.error("Error saving unit:", error);
      toast({
        title: "Erro",
        description: error instanceof Error ? error.message : "Falha ao salvar unidade",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja deletar esta unidade?")) return;

    try {
      const response = await fetch(`/api/units/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete unit");

      toast({
        title: "Sucesso",
        description: "Unidade deletada",
      });

      fetchUnits();
    } catch (error) {
      console.error("Error deleting unit:", error);
      toast({
        title: "Erro",
        description: "Falha ao deletar unidade",
        variant: "destructive",
      });
    }
  };

  const handleEdit = (unit: Unit) => {
    setFormData({
      name: unit.name,
      location: unit.location,
      code: unit.code,
    });
    setEditingId(unit.id);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingId(null);
    setFormData({ name: "", location: "", code: "" });
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Unidades (Campus)
          </h1>
          <p className="text-gray-600 mt-2">
            Gerencie múltiplas unidades e campus da universidade
          </p>
        </div>

        {/* Add New Unit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingId(null)}>
              <Plus className="w-4 h-4 mr-2" />
              Nova Unidade
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingId ? "Editar Unidade" : "Nova Unidade"}
              </DialogTitle>
              <DialogDescription>
                {editingId
                  ? "Atualize as informações da unidade"
                  : "Preencha os dados para criar uma nova unidade"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nome da Unidade
                </label>
                <Input
                  placeholder="ex: Campus Principal"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Localização
                </label>
                <Input
                  placeholder="ex: São Paulo"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Código
                </label>
                <Input
                  placeholder="ex: MAIN"
                  value={formData.code}
                  onChange={(e) =>
                    setFormData({ ...formData, code: e.target.value })
                  }
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                {editingId ? "Atualizar" : "Criar"} Unidade
              </Button>
            </form>
          </DialogContent>
        </Dialog>

        {/* Units Table */}
        <div className="bg-white rounded-lg border border-gray-200">
          {loading ? (
            <div className="flex items-center justify-center p-8">
              <p className="text-gray-600">Carregando unidades...</p>
            </div>
          ) : units.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-8">
              <MapPin className="w-12 h-12 text-gray-300 mb-4" />
              <p className="text-gray-600 font-medium">
                Nenhuma unidade encontrada
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Crie sua primeira unidade para começar
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Localização</TableHead>
                  <TableHead>Código</TableHead>
                  <TableHead>Data de Criação</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {units.map((unit) => (
                  <TableRow key={unit.id}>
                    <TableCell className="font-medium">{unit.name}</TableCell>
                    <TableCell>{unit.location}</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-gray-100 rounded text-sm font-medium">
                        {unit.code}
                      </span>
                    </TableCell>
                    <TableCell>
                      {new Date(unit.created_at).toLocaleDateString("pt-BR")}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(unit)}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(unit.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>

        {/* Summary */}
        {!loading && (
          <div className="text-sm text-gray-600">
            Mostrando {units.length} de {units.length} unidade
            {units.length !== 1 ? "s" : ""}
          </div>
        )}
      </div>
    </Layout>
  );
}
