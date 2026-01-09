import { useStudent, usePromoteStudent } from "@/hooks/use-university";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { useRoute, Link } from "wouter";
import { Loader2, ArrowLeft, GraduationCap, Mail, Phone, MapPin, Calendar, Award, ArrowUpCircle } from "lucide-react";
import { Button } from "@/components/ui/button"; // Assuming shadcn button exists or using custom class
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function StudentDetail() {
  const [, params] = useRoute("/etudiants/:id");
  const id = parseInt(params?.id || "0");
  const { data: student, isLoading } = useStudent(id);
  const { mutate: promote, isPending: isPromoting } = usePromoteStudent();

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

  if (!student) {
    return (
      <div className="flex h-screen bg-muted/30">
        <Sidebar />
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <h2 className="text-xl font-bold">Étudiant introuvable</h2>
          <Link href="/etudiants" className="btn-primary">Retour à la liste</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-muted/30 font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Dossier Étudiant" />
        
        <main className="flex-1 overflow-auto p-8">
          <div className="max-w-5xl mx-auto">
            
            <div className="flex items-center gap-4 mb-8">
              <Link href="/etudiants" className="btn-secondary w-10 h-10 p-0 flex items-center justify-center rounded-full">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold font-display text-primary">
                  {student.nom} {student.postNom} {student.prenom}
                </h1>
                <p className="text-muted-foreground text-sm">Matricule: {student.id.toString().padStart(6, '0')}</p>
              </div>
              <div className="ml-auto">
                 <button 
                  onClick={() => {
                    if (confirm(`Voulez-vous vraiment promouvoir ${student.prenom} au niveau supérieur ?`)) {
                      promote(student.id);
                    }
                  }}
                  disabled={isPromoting}
                  className="btn-primary bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-900/10"
                >
                  {isPromoting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <ArrowUpCircle className="w-4 h-4 mr-2" />}
                  Passer au niveau supérieur
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Column: Academic Info */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-border/60 overflow-hidden">
                  <div className="bg-primary/5 px-6 py-4 border-b border-primary/10 flex items-center gap-3">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-primary">Parcours Académique</h3>
                  </div>
                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Niveau Actuel</p>
                      <p className="text-2xl font-bold text-foreground">{student.niveau}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Cycle</p>
                      <p className="text-lg font-medium text-foreground">{student.cycle}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Département</p>
                      <p className="text-lg font-medium text-foreground">Informatique de Gestion</p> 
                      {/* Note: In a real app the join would bring this name, currently relying on ID or expanded query */}
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Année Académique</p>
                      <p className="text-lg font-medium text-foreground">{student.anneeAcademique}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-border/60 overflow-hidden">
                  <div className="bg-orange-50 px-6 py-4 border-b border-orange-100 flex items-center gap-3">
                    <Award className="w-5 h-5 text-orange-600" />
                    <h3 className="font-semibold text-orange-700">Antécédents Scolaires</h3>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 p-4 rounded-lg bg-orange-50/50 border border-orange-100 mb-4">
                      <div className={`w-3 h-3 rounded-full ${student.diplomeEtatObtenu ? 'bg-green-500' : 'bg-red-500'}`} />
                      <span className="font-medium text-foreground">
                        {student.diplomeEtatObtenu ? "Diplôme d'État Obtenu" : "Diplôme d'État Non Renseigné"}
                      </span>
                      {student.anneeObtentionDiplome && (
                        <span className="text-muted-foreground ml-auto">Année: {student.anneeObtentionDiplome}</span>
                      )}
                    </div>
                    <div>
                       <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">École de Provenance</p>
                       <p className="text-base font-medium text-foreground">{student.ecoleSecondaireOrigine || "Non renseigné"}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Personal Info */}
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-border/60 overflow-hidden">
                  <div className="px-6 py-8 bg-gradient-to-b from-primary/10 to-transparent flex flex-col items-center text-center">
                    <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-3xl font-display font-bold text-primary mb-4 border-4 border-white shadow-lg">
                      {student.nom[0]}{student.prenom[0]}
                    </div>
                    <h2 className="text-lg font-bold">{student.prenom} {student.nom}</h2>
                    <p className="text-sm text-muted-foreground">{student.nationalite} • {student.sexe === 'M' ? 'Masculin' : 'Féminin'}</p>
                  </div>
                  
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm truncate">{student.email}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{student.telephone}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{student.adresse}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Né(e) le {format(new Date(student.dateNaissance), "dd MMM yyyy", { locale: fr })}</span>
                    </div>
                    <div className="pl-7 text-xs text-muted-foreground">
                      à {student.lieuNaissance}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
