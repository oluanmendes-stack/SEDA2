import { RequestHandler } from "express";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_ANON_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);

export const getActivities: RequestHandler = async (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;

    const { data, error } = await supabase
      .from("atividades")
      .select("*")
      .order("timestamp", { ascending: false })
      .limit(limit);

    if (error) {
      console.warn("Activities table not ready:", error.message);
      return res.json([]);
    }
    res.json(data || []);
  } catch (error) {
    console.error("Error fetching activities:", error);
    res.json([]);
  }
};

export const createActivity: RequestHandler = async (req, res) => {
  try {
    const { type, description, details, user_id } = req.body;

    const { data, error } = await supabase
      .from("atividades")
      .insert([
        {
          type,
          description,
          details,
          user_id,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (error) {
    console.error("Error creating activity:", error);
    res.status(500).json({ error: "Failed to create activity" });
  }
};
