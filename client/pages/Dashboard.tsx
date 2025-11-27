import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Users,
  BookOpen,
  Building2,
  GraduationCap,
  Clock,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

interface Stats {
  students: number;
  professors: number;
  courses: number;
  departments: number;
}

interface Activity {
  id: string;
  type: string;
  description: string;
  details: string;
  timestamp: string;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    students: 0,
    professors: 0,
    courses: 0,
    departments: 0,
  });
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, activitiesRes] = await Promise.all([
          fetch("/api/stats"),
          fetch("/api/activities?limit=10"),
        ]);

        const statsData = await statsRes.json();
        const activitiesData = await activitiesRes.json();

        setStats(statsData);
        setActivities(Array.isArray(activitiesData) ? activitiesData : []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const entities = [
    {
      title: "Estudantes",
      path: "/students",
      count: stats.students,
      icon: GraduationCap,
      color: "from-blue-50 to-blue-100",
      accent: "text-blue-600",
    },
    {
      title: "Professores",
      path: "/professors",
      count: stats.professors,
      icon: Users,
      color: "from-green-50 to-green-100",
      accent: "text-green-600",
    },
    {
      title: "Cursos",
      path: "/courses",
      count: stats.courses,
      icon: BookOpen,
      color: "from-purple-50 to-purple-100",
      accent: "text-purple-600",
    },
    {
      title: "Departamentos",
      path: "/departments",
      count: stats.departments,
      icon: Building2,
      color: "from-amber-50 to-amber-100",
      accent: "text-amber-600",
    },
    {
      title: "Turnos",
      path: "/shifts",
      count: 3,
      icon: Clock,
      color: "from-red-50 to-red-100",
      accent: "text-red-600",
    },
    {
      title: "Unidades",
      path: "/units",
      count: 5,
      icon: MapPin,
      color: "from-indigo-50 to-indigo-100",
      accent: "text-indigo-600",
    },
  ];

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins} minuto${diffMins !== 1 ? "s" : ""} atrás`;
    if (diffHours < 24) return `${diffHours} hora${diffHours !== 1 ? "s" : ""} atrás`;
    if (diffDays < 7) return `${diffDays} dia${diffDays !== 1 ? "s" : ""} atrás`;
    return date.toLocaleDateString("pt-BR");
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Visão geral da sua instituição universitária
          </p>
        </div>

        {/* Entity Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {entities.map((entity) => {
            const Icon = entity.icon;
            return (
              <Link to={entity.path} key={entity.title}>
                <div
                  className={`bg-gradient-to-br ${entity.color} rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer h-full`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <Icon className={`w-8 h-8 ${entity.accent}`} />
                    <span className="text-xs font-semibold text-gray-600 bg-white px-2 py-1 rounded">
                      Ver tudo
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {entity.title}
                  </h3>
                  <p className={`text-3xl font-bold ${entity.accent}`}>
                    {loading ? "..." : entity.count}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-1 bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Ações Rápidas
            </h2>
            <div className="space-y-3">
              <Link to="/students">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  size="sm"
                >
                  + Novo Estudante
                </Button>
              </Link>
              <Link to="/professors">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  size="sm"
                >
                  + Novo Professor
                </Button>
              </Link>
              <Link to="/courses">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  size="sm"
                >
                  + Novo Curso
                </Button>
              </Link>
              <Link to="/departments">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  size="sm"
                >
                  + Novo Departamento
                </Button>
              </Link>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Atividades Recentes
            </h2>
            <div className="space-y-4">
              {loading ? (
                <p className="text-gray-600">Carregando atividades...</p>
              ) : activities.length === 0 ? (
                <p className="text-gray-600">Nenhuma atividade registrada</p>
              ) : (
                activities.map((activity) => (
                  <div
                    key={activity.id}
                    className="border-b border-gray-200 pb-4 last:border-0"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium text-gray-900">
                          {activity.description}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          {activity.details}
                        </p>
                      </div>
                      <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                        {formatTime(activity.timestamp)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
