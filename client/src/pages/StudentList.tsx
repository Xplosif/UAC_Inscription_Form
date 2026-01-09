import { useStudents } from "@/hooks/use-university";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Link } from "wouter";
import { Loader2, Eye, UserPlus, Filter } from "lucide-react";
import { useState } from "react";

export default function StudentList() {
  const { data: students, isLoading } = useStudents();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = students?.filter(s => {
    const search = searchTerm.toLowerCase();
    return (
      s.nom.toLowerCase().includes(search) || 
      s.postNom.toLowerCase().includes(search) || 
      s.prenom.toLowerCase().includes(search)
    );
  });

  if (isLoading) {
    return (
      <div className="flex h-screen bg-muted/30">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-muted/30 font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Liste des Étudiants" />
        
        <main className="flex-1 overflow-auto p-8">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div className="relative w-full max-w-sm">
              <input 
                placeholder="Filtrer par nom..." 
                className="input-field pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            </div>
            
            <Link href="/inscription" className="btn-primary">
              <UserPlus className="w-4 h-4 mr-2" />
              Nouvelle Inscription
            </Link>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-border/60 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-6 py-4 font-semibold text-foreground">Nom Complet</th>
                  <th className="px-6 py-4 font-semibold text-foreground">Faculté / Département</th>
                  <th className="px-6 py-4 font-semibold text-foreground">Cycle</th>
                  <th className="px-6 py-4 font-semibold text-foreground">Niveau</th>
                  <th className="px-6 py-4 font-semibold text-foreground">Année</th>
                  <th className="px-6 py-4 text-right font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {filteredStudents?.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                      Aucun étudiant trouvé
                    </td>
                  </tr>
                ) : filteredStudents?.map((student) => (
                  <tr key={student.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-foreground">{student.nom} {student.postNom} {student.prenom}</div>
                      <div className="text-xs text-muted-foreground">{student.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-foreground">{student.department.faculty.name}</div>
                      <div className="text-xs text-muted-foreground">{student.department.name}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                        {student.cycle}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium">{student.niveau}</td>
                    <td className="px-6 py-4 text-muted-foreground">{student.anneeAcademique}</td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/etudiants/${student.id}`} className="btn-secondary h-8 px-3 text-xs">
                        <Eye className="w-3.5 h-3.5 mr-1.5" />
                        Détails
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
