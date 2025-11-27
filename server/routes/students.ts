import { RequestHandler } from "express";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_ANON_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);

export const getStudents: RequestHandler = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("estudantes")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(data || []);
  } catch (error) {
    console.error("Error fetching students:", error);
    res.status(500).json({ error: "Failed to fetch students" });
  }
};

export const getStudent: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from("estudantes")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    console.error("Error fetching student:", error);
    res.status(500).json({ error: "Failed to fetch student" });
  }
};

export const createStudent: RequestHandler = async (req, res) => {
  try {
    const { name, registration, email, course } = req.body;

    const { data, error } = await supabase
      .from("estudantes")
      .insert([
        {
          name,
          registration,
          email,
          course,
          status: "active",
        },
      ])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (error) {
    console.error("Error creating student:", error);
    res.status(500).json({ error: "Failed to create student" });
  }
};

export const updateStudent: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, registration, email, course, status } = req.body;

    const { data, error } = await supabase
      .from("estudantes")
      .update({
        name,
        registration,
        email,
        course,
        status,
      })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    console.error("Error updating student:", error);
    res.status(500).json({ error: "Failed to update student" });
  }
};

export const deleteStudent: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase.from("students").delete().eq("id", id);

    if (error) throw error;
    res.json({ success: true });
  } catch (error) {
    console.error("Error deleting student:", error);
    res.status(500).json({ error: "Failed to delete student" });
  }
};
