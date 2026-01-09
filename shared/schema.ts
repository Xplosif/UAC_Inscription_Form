import { pgTable, text, serial, integer, boolean, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// === TABLE DEFINITIONS ===

export const faculties = pgTable("faculties", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
});

export const departments = pgTable("departments", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  facultyId: integer("faculty_id").references(() => faculties.id).notNull(),
});

export const students = pgTable("students", {
  id: serial("id").primaryKey(),
  
  // Identité
  nom: text("nom").notNull(),
  postNom: text("post_nom").notNull(),
  prenom: text("prenom").notNull(),
  sexe: text("sexe").notNull(), // M, F
  dateNaissance: text("date_naissance").notNull(), // Using text for date to simplify form handling/serialization
  lieuNaissance: text("lieu_naissance").notNull(),
  nationalite: text("nationalite").notNull(),

  // Coordonnées
  adresse: text("adresse").notNull(),
  telephone: text("telephone").notNull(),
  email: text("email").notNull(),

  // Scolarité antérieure
  diplomeEtatObtenu: boolean("diplome_etat_obtenu").notNull().default(false),
  anneeObtentionDiplome: integer("annee_obtention_diplome"),
  ecoleSecondaireOrigine: text("ecole_secondaire_origine"),

  // Informations UAC/Beni
  departmentId: integer("department_id").references(() => departments.id).notNull(),
  cycle: text("cycle").notNull(), // Licence, Master, Doctorat
  niveau: text("niveau").notNull(), // L1, L2, L3, M1, M2, D1, D2, D3
  anneeAcademique: text("annee_academique").notNull(), // ex: 2025–2026

  // Validation
  acceptationReglement: boolean("acceptation_reglement").notNull().default(false),
});

// === RELATIONS ===

export const facultiesRelations = relations(faculties, ({ many }) => ({
  departments: many(departments),
}));

export const departmentsRelations = relations(departments, ({ one, many }) => ({
  faculty: one(faculties, {
    fields: [departments.facultyId],
    references: [faculties.id],
  }),
  students: many(students),
}));

export const studentsRelations = relations(students, ({ one }) => ({
  department: one(departments, {
    fields: [students.departmentId],
    references: [departments.id],
  }),
}));

// === SCHEMAS ===

export const insertStudentSchema = createInsertSchema(students).omit({ id: true });
export const insertFacultySchema = createInsertSchema(faculties).omit({ id: true });
export const insertDepartmentSchema = createInsertSchema(departments).omit({ id: true });

export type Student = typeof students.$inferSelect;
export type InsertStudent = z.infer<typeof insertStudentSchema>;
export type Faculty = typeof faculties.$inferSelect;
export type Department = typeof departments.$inferSelect;
