import { RequestHandler } from "express";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_ANON_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);

export const getCourses: RequestHandler = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("cursos")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(data || []);
  } catch (error) {
    console.error("Error fetching courses:", error);
    res.status(500).json({ error: "Failed to fetch courses" });
  }
};

export const getCourse: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from("cursos")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    console.error("Error fetching course:", error);
    res.status(500).json({ error: "Failed to fetch course" });
  }
};

export const createCourse: RequestHandler = async (req, res) => {
  try {
    const { name, code, coordinator, department, description } = req.body;

    const { data, error } = await supabase
      .from("cursos")
      .insert([
        {
          name,
          code,
          coordinator,
          department,
          description,
          status: "active",
        },
      ])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (error) {
    console.error("Error creating course:", error);
    res.status(500).json({ error: "Failed to create course" });
  }
};

export const updateCourse: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, code, coordinator, department, description, status } =
      req.body;

    const { data, error } = await supabase
      .from("cursos")
      .update({
        name,
        code,
        coordinator,
        department,
        description,
        status,
      })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    console.error("Error updating course:", error);
    res.status(500).json({ error: "Failed to update course" });
  }
};

export const deleteCourse: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase.from("courses").delete().eq("id", id);

    if (error) throw error;
    res.json({ success: true });
  } catch (error) {
    console.error("Error deleting course:", error);
    res.status(500).json({ error: "Failed to delete course" });
  }
};
