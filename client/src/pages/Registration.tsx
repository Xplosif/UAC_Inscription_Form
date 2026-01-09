import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertStudentSchema, type InsertStudent } from "@shared/schema";
import { useCreateStudent, useFaculties } from "@/hooks/use-university";
import { useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { Check, Loader2, Save, User, MapPin, School, GraduationCap } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const formSchema = insertStudentSchema.extend({
  // Ensure types match what backend expects from text inputs
  anneeObtentionDiplome: z.coerce.number().optional(),
  departmentId: z.coerce.number(),
});

type FormValues = z.infer<typeof formSchema>;

export default function Registration() {
  const [, setLocation] = useLocation();
  const { mutate, isPending } = useCreateStudent();
  const { data: faculties, isLoading: isLoadingFaculties } = useFaculties();
  const [selectedFacultyId, setSelectedFacultyId] = useState<string>("");

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      diplomeEtatObtenu: false,
      acceptationReglement: false,
      anneeAcademique: "2025-2026",
      sexe: "M",
    },
  });

  const selectedFaculty = faculties?.find(f => f.id === parseInt(selectedFacultyId));
  const availableDepartments = selectedFaculty?.departments || [];

  function onSubmit(data: FormValues) {
    mutate(data, {
      onSuccess: () => setLocation("/etudiants"),
    });
  }

  // Helper for error messages
  const error = (field: keyof FormValues) => form.formState.errors[field]?.message;

  if (isLoadingFaculties) {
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
        <Header title="Inscription Nouvel Étudiant" />
        
        <main className="flex-1 overflow-auto p-8">
          <div className="max-w-4xl mx-auto">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              {/* Section 1: Identité */}
              <section className="bg-white rounded-xl p-6 shadow-sm border border-border/60">
                <div className="flex items-center gap-3 mb-6 border-b border-border/40 pb-4">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <User className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Identité de l'Étudiant</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Nom</label>
                    <input {...form.register("nom")} className="input-field" placeholder="Ex: KAVIRA" />
                    {error("nom") && <p className="text-xs text-red-500">{error("nom")}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Post-nom</label>
                    <input {...form.register("postNom")} className="input-field" placeholder="Ex: MASIKA" />
                    {error("postNom") && <p className="text-xs text-red-500">{error("postNom")}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Prénom</label>
                    <input {...form.register("prenom")} className="input-field" placeholder="Ex: Divine" />
                    {error("prenom") && <p className="text-xs text-red-500">{error("prenom")}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Sexe</label>
                    <select {...form.register("sexe")} className="input-field">
                      <option value="M">Masculin</option>
                      <option value="F">Féminin</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Date de Naissance</label>
                    <input type="date" {...form.register("dateNaissance")} className="input-field" />
                    {error("dateNaissance") && <p className="text-xs text-red-500">{error("dateNaissance")}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Lieu de Naissance</label>
                    <input {...form.register("lieuNaissance")} className="input-field" placeholder="Ex: Butembo" />
                    {error("lieuNaissance") && <p className="text-xs text-red-500">{error("lieuNaissance")}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Nationalité</label>
                    <input {...form.register("nationalite")} className="input-field" placeholder="Ex: Congolaise" />
                    {error("nationalite") && <p className="text-xs text-red-500">{error("nationalite")}</p>}
                  </div>
                </div>
              </section>

              {/* Section 2: Coordonnées */}
              <section className="bg-white rounded-xl p-6 shadow-sm border border-border/60">
                <div className="flex items-center gap-3 mb-6 border-b border-border/40 pb-4">
                  <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Coordonnées</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground/80">Adresse Physique</label>
                    <input {...form.register("adresse")} className="input-field" placeholder="Ex: Q. Matonge, Av. Président de la République, No 10" />
                    {error("adresse") && <p className="text-xs text-red-500">{error("adresse")}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Téléphone</label>
                    <input {...form.register("telephone")} className="input-field" placeholder="+243..." />
                    {error("telephone") && <p className="text-xs text-red-500">{error("telephone")}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Email</label>
                    <input type="email" {...form.register("email")} className="input-field" placeholder="student@example.com" />
                    {error("email") && <p className="text-xs text-red-500">{error("email")}</p>}
                  </div>
                </div>
              </section>

              {/* Section 3: Scolarité Antérieure */}
              <section className="bg-white rounded-xl p-6 shadow-sm border border-border/60">
                <div className="flex items-center gap-3 mb-6 border-b border-border/40 pb-4">
                  <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                    <School className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Scolarité Antérieure</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  <div className="flex items-center gap-3 p-4 border border-input rounded-lg">
                    <input 
                      type="checkbox" 
                      id="diplome" 
                      {...form.register("diplomeEtatObtenu")} 
                      className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
                    />
                    <label htmlFor="diplome" className="text-sm font-medium cursor-pointer">J'ai obtenu mon Diplôme d'État</label>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Année d'Obtention</label>
                    <input type="number" {...form.register("anneeObtentionDiplome")} className="input-field" placeholder="Ex: 2024" />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground/80">École Secondaire de Provenance</label>
                    <input {...form.register("ecoleSecondaireOrigine")} className="input-field" placeholder="Ex: Institut de Goma" />
                  </div>
                </div>
              </section>

              {/* Section 4: UAC/Beni Info */}
              <section className="bg-white rounded-xl p-6 shadow-sm border border-border/60">
                <div className="flex items-center gap-3 mb-6 border-b border-border/40 pb-4">
                  <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Inscription Académique</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Faculté</label>
                    <select 
                      className="input-field" 
                      value={selectedFacultyId} 
                      onChange={(e) => {
                        setSelectedFacultyId(e.target.value);
                        form.setValue("departmentId", 0); // Reset dept
                      }}
                    >
                      <option value="">Sélectionner une faculté...</option>
                      {faculties?.map(f => (
                        <option key={f.id} value={f.id}>{f.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Département</label>
                    <select 
                      {...form.register("departmentId")} 
                      className="input-field"
                      disabled={!selectedFacultyId}
                    >
                      <option value="">Sélectionner un département...</option>
                      {availableDepartments.map(d => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                    {error("departmentId") && <p className="text-xs text-red-500">{error("departmentId")}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Cycle</label>
                    <select {...form.register("cycle")} className="input-field">
                      <option value="Licence">Licence</option>
                      <option value="Master">Master</option>
                      <option value="Doctorat">Doctorat</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Niveau</label>
                    <select {...form.register("niveau")} className="input-field">
                      <option value="L1">Premier Graduat / L1</option>
                      <option value="L2">Deuxième Graduat / L2</option>
                      <option value="L3">Troisième Graduat / L3</option>
                      <option value="M1">Premier Master / M1</option>
                      <option value="M2">Deuxième Master / M2</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Année Académique</label>
                    <input {...form.register("anneeAcademique")} className="input-field bg-gray-50" readOnly />
                  </div>
                </div>
              </section>

              {/* Validation */}
              <div className="bg-primary/5 rounded-xl p-6 border border-primary/10">
                <div className="flex items-start gap-3">
                  <input 
                    type="checkbox" 
                    id="acceptation"
                    {...form.register("acceptationReglement")}
                    className="mt-1 w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary" 
                  />
                  <div className="space-y-1">
                    <label htmlFor="acceptation" className="text-sm font-medium cursor-pointer text-foreground">
                      Attestation d'exactitude
                    </label>
                    <p className="text-xs text-muted-foreground">
                      Je certifie sur l'honneur que les renseignements fournis ci-dessus sont exacts. 
                      Toute fausse déclaration pourra entraîner l'annulation de mon inscription.
                    </p>
                    {error("acceptationReglement") && <p className="text-xs text-red-500 mt-1">Vous devez accepter ce règlement</p>}
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button 
                  type="submit" 
                  disabled={isPending}
                  className="btn-primary min-w-[200px] text-base py-3 h-auto"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Traitement...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5 mr-2" />
                      Enregistrer l'Inscription
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
