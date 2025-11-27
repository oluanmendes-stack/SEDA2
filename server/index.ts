import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  getStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent,
} from "./routes/students";
import {
  getProfessors,
  getProfessor,
  createProfessor,
  updateProfessor,
  deleteProfessor,
} from "./routes/professors";
import {
  getCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
} from "./routes/courses";
import {
  getDepartments,
  getDepartment,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from "./routes/departments";
import { getStats } from "./routes/stats";
import {
  getShifts,
  getShift,
  createShift,
  updateShift,
  deleteShift,
} from "./routes/shifts";
import {
  getUnits,
  getUnit,
  createUnit,
  updateUnit,
  deleteUnit,
} from "./routes/units";
import { getActivities, createActivity } from "./routes/activities";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Stats route
  app.get("/api/stats", getStats);

  // Students routes
  app.get("/api/students", getStudents);
  app.get("/api/students/:id", getStudent);
  app.post("/api/students", createStudent);
  app.put("/api/students/:id", updateStudent);
  app.delete("/api/students/:id", deleteStudent);

  // Professors routes
  app.get("/api/professors", getProfessors);
  app.get("/api/professors/:id", getProfessor);
  app.post("/api/professors", createProfessor);
  app.put("/api/professors/:id", updateProfessor);
  app.delete("/api/professors/:id", deleteProfessor);

  // Courses routes
  app.get("/api/courses", getCourses);
  app.get("/api/courses/:id", getCourse);
  app.post("/api/courses", createCourse);
  app.put("/api/courses/:id", updateCourse);
  app.delete("/api/courses/:id", deleteCourse);

  // Departments routes
  app.get("/api/departments", getDepartments);
  app.get("/api/departments/:id", getDepartment);
  app.post("/api/departments", createDepartment);
  app.put("/api/departments/:id", updateDepartment);
  app.delete("/api/departments/:id", deleteDepartment);

  // Shifts routes
  app.get("/api/shifts", getShifts);
  app.get("/api/shifts/:id", getShift);
  app.post("/api/shifts", createShift);
  app.put("/api/shifts/:id", updateShift);
  app.delete("/api/shifts/:id", deleteShift);

  // Units routes
  app.get("/api/units", getUnits);
  app.get("/api/units/:id", getUnit);
  app.post("/api/units", createUnit);
  app.put("/api/units/:id", updateUnit);
  app.delete("/api/units/:id", deleteUnit);

  // Activities routes
  app.get("/api/activities", getActivities);
  app.post("/api/activities", createActivity);

  return app;
}
