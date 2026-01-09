import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Initialize seed data
  await storage.seedFacultiesAndDepartments();

  // Faculties & Departments
  app.get(api.faculties.list.path, async (req, res) => {
    const data = await storage.getFacultiesWithDepartments();
    res.json(data);
  });

  // Students
  app.get(api.students.list.path, async (req, res) => {
    const list = await storage.getStudents();
    res.json(list);
  });

  app.get(api.students.get.path, async (req, res) => {
    const student = await storage.getStudent(Number(req.params.id));
    if (!student) {
      return res.status(404).json({ message: 'Étudiant non trouvé' });
    }
    res.json(student);
  });

  app.post(api.students.create.path, async (req, res) => {
    try {
      const input = api.students.create.input.parse(req.body);
      const student = await storage.createStudent(input);
      res.status(201).json(student);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.put(api.students.update.path, async (req, res) => {
    try {
      const input = api.students.update.input.parse(req.body);
      const student = await storage.updateStudent(Number(req.params.id), input);
      res.json(student);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.patch(api.students.promote.path, async (req, res) => {
      const id = Number(req.params.id);
      const student = await storage.getStudent(id);
      
      if (!student) {
          return res.status(404).json({ message: "Étudiant non trouvé" });
      }

      // Logic LMD Promotion
      const levels = ["L1", "L2", "L3", "M1", "M2", "D1", "D2", "D3"];
      const currentIndex = levels.indexOf(student.niveau);
      let nextLevel = student.niveau;
      let nextCycle = student.cycle;

      if (currentIndex !== -1 && currentIndex < levels.length - 1) {
          nextLevel = levels[currentIndex + 1];
          
          // Update Cycle automatically
          if (nextLevel === "M1") nextCycle = "Master";
          if (nextLevel === "D1") nextCycle = "Doctorat";
      }

      const updated = await storage.updateStudent(id, { niveau: nextLevel, cycle: nextCycle });
      res.json(updated);
  });

  return httpServer;
}
