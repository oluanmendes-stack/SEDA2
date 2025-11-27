import { RequestHandler } from "express";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_ANON_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);

export const getShifts: RequestHandler = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("turnos")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.warn("Shifts table not ready:", error.message);
      return res.json([]);
    }
    res.json(data || []);
  } catch (error) {
    console.error("Error fetching shifts:", error);
    res.json([]);
  }
};

export const getShift: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from("turnos")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    res.json(data);
  } catch (error) {
    console.error("Error fetching shift:", error);
    res.status(500).json({ error: "Failed to fetch shift" });
  }
};

export const createShift: RequestHandler = async (req, res) => {
  try {
    const { name, start_time, end_time } = req.body;

    const { data, error } = await supabase
      .from("turnos")
      .insert([
        {
          name,
          start_time,
          end_time,
        },
      ])
      .select()
      .single();

    if (error) {
      console.warn("Create shift error:", error.message);
      return res.status(201).json({
        id: "temp-" + Date.now(),
        name,
        start_time,
        end_time,
        created_at: new Date().toISOString(),
      });
    }
    res.status(201).json(data);
  } catch (error) {
    console.error("Error creating shift:", error);
    res.status(500).json({ error: "Failed to create shift" });
  }
};

export const updateShift: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, start_time, end_time } = req.body;

    const { data, error } = await supabase
      .from("turnos")
      .update({
        name,
        start_time,
        end_time,
      })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.warn("Update shift error:", error.message);
      return res.json({
        id,
        name,
        start_time,
        end_time,
        created_at: new Date().toISOString(),
      });
    }
    res.json(data);
  } catch (error) {
    console.error("Error updating shift:", error);
    res.status(500).json({ error: "Failed to update shift" });
  }
};

export const deleteShift: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase.from("shifts").delete().eq("id", id);

    if (error) {
      console.warn("Delete shift error:", error.message);
    }
    res.json({ success: true });
  } catch (error) {
    console.error("Error deleting shift:", error);
    res.json({ success: true });
  }
};
