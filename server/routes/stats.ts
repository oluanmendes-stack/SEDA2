import { RequestHandler } from "express";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_ANON_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);

export const getStats: RequestHandler = async (req, res) => {
  try {
    const [studentsRes, professorsRes, coursesRes, departmentsRes] =
      await Promise.all([
        supabase.from("estudantes").select("id", { count: "exact", head: true }),
        supabase
          .from("professores")
          .select("id", { count: "exact", head: true }),
        supabase.from("cursos").select("id", { count: "exact", head: true }),
        supabase
          .from("departamentos")
          .select("id", { count: "exact", head: true }),
      ]);

    const stats = {
      estudantes: studentsRes.count || 0,
      professores: professorsRes.count || 0,
      cursos: coursesRes.count || 0,
      departamentos: departmentsRes.count || 0,
    };

    res.json(stats);
  } catch (error) {
    console.error("Error fetching stats:", error);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
};
