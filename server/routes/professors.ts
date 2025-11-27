import { RequestHandler } from "express";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_ANON_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);

export const getProfessors: RequestHandler = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("professores")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(data || []);
  } catch (error) {
    console.error("Error fetching professors:", error);
    res.status(500).json({ error: "Failed to fetch professors" });
  }
};

export const getProfessor: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from("professores")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    console.error("Error fetching professor:", error);
    res.status(500).json({ error: "Failed to fetch professor" });
  }
};

export const createProfessor: RequestHandler = async (req, res) => {
  try {
    const { name, registration, email, titulation, category, department } =
      req.body;

    const { data, error } = await supabase
      .from("professores")
      .insert([
        {
          name,
          registration,
          email,
          titulation,
          category,
          department,
          status: "active",
        },
      ])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (error) {
    console.error("Error creating professor:", error);
    res.status(500).json({ error: "Failed to create professor" });
  }
};

export const updateProfessor: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      registration,
      email,
      titulation,
      category,
      department,
      status,
    } = req.body;

    const { data, error } = await supabase
      .from("professores")
      .update({
        name,
        registration,
        email,
        titulation,
        category,
        department,
        status,
      })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    console.error("Error updating professor:", error);
    res.status(500).json({ error: "Failed to update professor" });
  }
};

export const deleteProfessor: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase.from("professors").delete().eq("id", id);

    if (error) throw error;
    res.json({ success: true });
  } catch (error) {
    console.error("Error deleting professor:", error);
    res.status(500).json({ error: "Failed to delete professor" });
  }
};
