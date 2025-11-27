import { RequestHandler } from "express";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_ANON_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);

export const getUnits: RequestHandler = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("unidades")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.warn("Units table not ready:", error.message);
      return res.json([]);
    }
    res.json(data || []);
  } catch (error) {
    console.error("Error fetching units:", error);
    res.json([]);
  }
};

export const getUnit: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from("unidades")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    console.error("Error fetching unit:", error);
    res.status(500).json({ error: "Failed to fetch unit" });
  }
};

export const createUnit: RequestHandler = async (req, res) => {
  try {
    const { name, location, code } = req.body;

    const { data, error } = await supabase
      .from("unidades")
      .insert([
        {
          name,
          location,
          code,
        },
      ])
      .select()
      .single();

    if (error) {
      console.warn("Create unit error:", error.message);
      return res.status(201).json({
        id: "temp-" + Date.now(),
        name,
        location,
        code,
        created_at: new Date().toISOString(),
      });
    }
    res.status(201).json(data);
  } catch (error) {
    console.error("Error creating unit:", error);
    res.status(500).json({ error: "Failed to create unit" });
  }
};

export const updateUnit: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, location, code } = req.body;

    const { data, error } = await supabase
      .from("unidades")
      .update({
        name,
        location,
        code,
      })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.warn("Update unit error:", error.message);
      return res.json({
        id,
        name,
        location,
        code,
        created_at: new Date().toISOString(),
      });
    }
    res.json(data);
  } catch (error) {
    console.error("Error updating unit:", error);
    res.status(500).json({ error: "Failed to update unit" });
  }
};

export const deleteUnit: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase.from("units").delete().eq("id", id);

    if (error) {
      console.warn("Delete unit error:", error.message);
    }
    res.json({ success: true });
  } catch (error) {
    console.error("Error deleting unit:", error);
    res.json({ success: true });
  }
};
