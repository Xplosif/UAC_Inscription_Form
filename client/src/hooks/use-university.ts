import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { InsertStudent, Student } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

// ============================================
// FACULTIES & DEPARTMENTS
// ============================================

export function useFaculties() {
  return useQuery({
    queryKey: [api.faculties.list.path],
    queryFn: async () => {
      const res = await fetch(api.faculties.list.path);
      if (!res.ok) throw new Error("Impossible de charger les facultés");
      return api.faculties.list.responses[200].parse(await res.json());
    },
  });
}

// ============================================
// STUDENTS
// ============================================

export function useStudents() {
  return useQuery({
    queryKey: [api.students.list.path],
    queryFn: async () => {
      const res = await fetch(api.students.list.path);
      if (!res.ok) throw new Error("Impossible de charger la liste des étudiants");
      return api.students.list.responses[200].parse(await res.json());
    },
  });
}

export function useStudent(id: number) {
  return useQuery({
    queryKey: [api.students.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.students.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Impossible de charger l'étudiant");
      return api.students.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useCreateStudent() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertStudent) => {
      const validated = api.students.create.input.parse(data);
      const res = await fetch(api.students.create.path, {
        method: api.students.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.students.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Erreur lors de l'inscription");
      }
      return api.students.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.students.list.path] });
      toast({
        title: "Inscription réussie",
        description: "L'étudiant a été enregistré avec succès.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: error.message,
      });
    },
  });
}

export function useUpdateStudent() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<InsertStudent>) => {
      const validated = api.students.update.input.parse(updates);
      const url = buildUrl(api.students.update.path, { id });
      
      const res = await fetch(url, {
        method: api.students.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        throw new Error("Erreur lors de la mise à jour");
      }
      return api.students.update.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [api.students.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.students.get.path, data.id] });
      toast({
        title: "Mise à jour réussie",
        description: "Les informations de l'étudiant ont été modifiées.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: error.message,
      });
    },
  });
}

export function usePromoteStudent() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.students.promote.path, { id });
      const res = await fetch(url, { method: api.students.promote.method });
      
      if (!res.ok) throw new Error("Impossible de promouvoir l'étudiant");
      return api.students.promote.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [api.students.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.students.get.path, data.id] });
      toast({
        title: "Promotion validée",
        description: `L'étudiant est passé au niveau ${data.niveau}.`,
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: error.message,
      });
    },
  });
}
