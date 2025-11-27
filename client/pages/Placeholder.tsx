import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

interface PlaceholderProps {
  title: string;
  description: string;
}

export function Placeholder({ title, description }: PlaceholderProps) {
  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
          <p className="text-gray-600 mt-2">{description}</p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-12 text-center">
          <AlertCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Página em Desenvolvimento
          </h2>
          <p className="text-gray-600 mb-6">
            Este módulo está sendo implementado. Continuarei desenvolvendo este
            recurso em breve. Peça para expandir este módulo no chat para ativar
            a funcionalidade completa.
          </p>
          <Button variant="outline">Voltar ao Dashboard</Button>
        </div>
      </div>
    </Layout>
  );
}
