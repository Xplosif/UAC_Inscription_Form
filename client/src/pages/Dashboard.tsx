import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { useStudents, useFaculties } from "@/hooks/use-university";
import { Users, GraduationCap, TrendingUp, BookOpen, Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const { data: students, isLoading: loadingStudents } = useStudents();
  const { data: faculties, isLoading: loadingFaculties } = useFaculties();

  if (loadingStudents || loadingFaculties) {
    return (
        <div className="flex h-screen bg-muted/30">
          <Sidebar />
          <div className="flex-1 flex items-center justify-center">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        </div>
      );
  }

  const totalStudents = students?.length || 0;
  const totalFaculties = faculties?.length || 0;
  
  // Calculate some simple stats
  const l1Students = students?.filter(s => s.niveau === 'L1').length || 0;
  const growth = "+12%"; // Mock data for demo

  return (
    <div className="flex h-screen bg-muted/30 font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Tableau de Bord" />
        
        <main className="flex-1 overflow-auto p-8">
          
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-primary to-blue-600 rounded-2xl p-8 mb-8 text-white shadow-xl shadow-primary/20 relative overflow-hidden">
             <div className="relative z-10">
                <h2 className="text-3xl font-display font-bold mb-2">Bienvenue sur le Portail UAC</h2>
                <p className="text-primary-foreground/80 max-w-xl">
                  Gérez les inscriptions, le suivi académique et les dossiers étudiants depuis une interface centralisée.
                </p>
                <div className="mt-6 flex gap-3">
                  <Link href="/inscription" className="px-5 py-2.5 bg-white text-primary rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors shadow-sm">
                    Nouvelle Inscription
                  </Link>
                  <Link href="/etudiants" className="px-5 py-2.5 bg-primary-foreground/10 text-white rounded-lg font-semibold text-sm hover:bg-primary-foreground/20 transition-colors">
                    Consulter l'Annuaire
                  </Link>
                </div>
             </div>
             {/* Decorative pattern */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl" />
             <div className="absolute bottom-0 right-20 w-32 h-32 bg-accent/20 rounded-full translate-y-1/2 blur-2xl" />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl border border-border/50 shadow-sm card-hover">
              <div className="flex items-start justify-between mb-4">
                <div className="p-2 bg-blue-50 text-primary rounded-lg">
                  <Users className="w-6 h-6" />
                </div>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">{growth}</span>
              </div>
              <p className="text-3xl font-bold font-display text-foreground">{totalStudents}</p>
              <p className="text-sm text-muted-foreground mt-1">Étudiants Inscrits</p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-border/50 shadow-sm card-hover">
              <div className="flex items-start justify-between mb-4">
                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                  <GraduationCap className="w-6 h-6" />
                </div>
              </div>
              <p className="text-3xl font-bold font-display text-foreground">{l1Students}</p>
              <p className="text-sm text-muted-foreground mt-1">Nouveaux (L1)</p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-border/50 shadow-sm card-hover">
               <div className="flex items-start justify-between mb-4">
                <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                  <BookOpen className="w-6 h-6" />
                </div>
              </div>
              <p className="text-3xl font-bold font-display text-foreground">{totalFaculties}</p>
              <p className="text-sm text-muted-foreground mt-1">Facultés Actives</p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-border/50 shadow-sm card-hover">
               <div className="flex items-start justify-between mb-4">
                <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                  <TrendingUp className="w-6 h-6" />
                </div>
              </div>
              <p className="text-3xl font-bold font-display text-foreground">98%</p>
              <p className="text-sm text-muted-foreground mt-1">Taux de Rétention</p>
            </div>
          </div>

          {/* Recent Registrations Preview */}
          <div className="bg-white rounded-xl shadow-sm border border-border/60 overflow-hidden">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold text-lg">Inscriptions Récentes</h3>
              <Link href="/etudiants" className="text-sm text-primary hover:underline font-medium">Tout voir</Link>
            </div>
            <div className="divide-y divide-border/50">
              {students?.slice(0, 5).map(student => (
                <div key={student.id} className="p-4 flex items-center gap-4 hover:bg-muted/30 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                    {student.nom[0]}{student.prenom[0]}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{student.nom} {student.prenom}</p>
                    <p className="text-xs text-muted-foreground">{student.department.name} • {student.niveau}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700">
                      Inscrit
                    </span>
                  </div>
                </div>
              ))}
              {students?.length === 0 && (
                <div className="p-8 text-center text-muted-foreground">Aucune inscription récente</div>
              )}
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
