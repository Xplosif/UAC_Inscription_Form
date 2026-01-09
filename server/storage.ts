import { db } from "./db";
import {
  students,
  faculties,
  departments,
  type InsertStudent,
  type Student,
  type Faculty,
  type Department
} from "@shared/schema";
import { eq, sql } from "drizzle-orm";

export interface IStorage {
  // Students
  getStudents(): Promise<(Student & { department: Department & { faculty: Faculty } })[]>;
  getStudent(id: number): Promise<Student | undefined>;
  createStudent(student: InsertStudent): Promise<Student>;
  updateStudent(id: number, updates: Partial<InsertStudent>): Promise<Student>;
  
  // Faculties & Departments
  getFacultiesWithDepartments(): Promise<(Faculty & { departments: Department[] })[]>;
  seedFacultiesAndDepartments(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getStudents(): Promise<(Student & { department: Department & { faculty: Faculty } })[]> {
    return await db.query.students.findMany({
      with: {
        department: {
          with: {
            faculty: true
          }
        }
      },
      orderBy: (students, { desc }) => [desc(students.id)]
    });
  }

  async getStudent(id: number): Promise<Student | undefined> {
    return await db.query.students.findFirst({
      where: eq(students.id, id),
    });
  }

  async createStudent(insertStudent: InsertStudent): Promise<Student> {
    const [student] = await db.insert(students).values(insertStudent).returning();
    return student;
  }

  async updateStudent(id: number, updates: Partial<InsertStudent>): Promise<Student> {
    const [updated] = await db.update(students)
      .set(updates)
      .where(eq(students.id, id))
      .returning();
    return updated;
  }

  async getFacultiesWithDepartments(): Promise<(Faculty & { departments: Department[] })[]> {
    return await db.query.faculties.findMany({
      with: {
        departments: true
      }
    });
  }

  async seedFacultiesAndDepartments(): Promise<void> {
    const existing = await db.select().from(faculties);
    if (existing.length > 0) return;

    const data = [
      {
        name: "Science Économique et de Gestion",
        departments: [
          "Informatique appliquée à la gestion des entreprises",
          "Management Général",
          "Gestion Financière",
          "Économie de Développement"
        ]
      },
      {
        name: "Science Agronomique et de l’Environnement",
        departments: [
          "Chimie Industrie",
          "Phyto Technique",
          "Environnement",
          "Production Végétale"
        ]
      },
      {
        name: "Science et Technologie",
        departments: [
          "Architecture",
          "Génie Informatique"
        ]
      },
      {
        name: "Science Psychologique et Sociale",
        departments: [
          "Psychologie Clinique",
          "Science Humaine"
        ]
      },
      {
        name: "Médecine Humaine",
        departments: [
          "Médecine Humaine"
        ]
      }
    ];

    for (const fac of data) {
      const [newFac] = await db.insert(faculties).values({ name: fac.name }).returning();
      for (const deptName of fac.departments) {
        await db.insert(departments).values({ name: deptName, facultyId: newFac.id });
      }
    }
  }
}

export const storage = new DatabaseStorage();
