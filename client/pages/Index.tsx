import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";
import {
  Users,
  BookOpen,
  Building2,
  GraduationCap,
  BarChart3,
  Zap,
  Shield,
  Globe,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

interface Stats {
  students: number;
  professors: number;
  courses: number;
  departments: number;
}

export default function Index() {
  const [stats, setStats] = useState<Stats>({
    students: 0,
    professors: 0,
    courses: 0,
    departments: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("/api/stats");
        const data = await response.json();
        setStats(data);
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statsDisplay = [
    { label: "Estudantes", value: loading ? "..." : stats.students, icon: GraduationCap },
    { label: "Professores", value: loading ? "..." : stats.professors, icon: Users },
    { label: "Cursos", value: loading ? "..." : stats.courses, icon: BookOpen },
    { label: "Departamentos", value: loading ? "..." : stats.departments, icon: Building2 },
  ];

  const features = [
    {
      icon: Users,
      title: "Gestão de Pessoas",
      description: "Gerencie estudantes, professores e departamentos",
    },
    {
      icon: BookOpen,
      title: "Cursos & Disciplinas",
      description: "Organize cursos, disciplinas e planos de ensino",
    },
    {
      icon: BarChart3,
      title: "Análise & Relatórios",
      description: "Visualize dados com dashboards inteligentes",
    },
    {
      icon: Globe,
      title: "Unidades Campus",
      description: "Gerencie múltiplos campus e unidades",
    },
    {
      icon: Shield,
      title: "Segurança",
      description: "Controle de acesso e autenticação segura",
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Sistema rápido e responsivo",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-12 md:py-20 mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Gestão Acadêmica Completa
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Sistema integrado de gestão universitária. Gerencie estudantes,
            professores, cursos, disciplinas e muito mais em uma única
            plataforma.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard">
              <Button size="lg" className="w-full sm:w-auto">
                Acessar Dashboard
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto"
              onClick={() =>
                document
                  .getElementById("features")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Ver Recursos
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {statsDisplay.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-lg border border-gray-200 p-6 text-center hover:shadow-lg transition-shadow"
            >
              <Icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <p className="text-3xl font-bold text-gray-900 mb-2">
                {stat.value}
              </p>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          );
        })}
      </section>

      {/* Features Section */}
      <section id="features" className="mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
          Recursos Principais
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-white rounded-lg border border-gray-200 p-8 hover:shadow-lg transition-shadow"
              >
                <Icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-8 md:p-12 text-white text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Comece a Gerenciar sua Universidade
        </h2>
        <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
          Acesse o dashboard para começar a gerenciar todos os aspectos da sua
          instituição universitária.
        </p>
        <Link to="/dashboard">
          <Button size="lg" variant="secondary">
            Ir para Dashboard
          </Button>
        </Link>
      </section>
    </Layout>
  );
}
