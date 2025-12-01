import { supabase } from "@/lib/supabaseClient";
import type { Pays, Zone, Entrepot } from "@shared/schema";

export async function paysLoader() {
  try {
    const { data, error } = await supabase
      .from("pays")
      .select("*")
      .order("nom");

    if (error) throw error;
    return { pays: (data as Pays[]) || [] };
  } catch (error) {
    console.error("Error loading pays:", error);
    return { pays: [], error: "Erreur au chargement des pays" };
  }
}

export async function zonesLoader({ params }: { params: { paysId?: string } }) {
  try {
    let query = supabase.from("zones").select("*");

    if (params?.paysId) {
      query = query.eq("pays_id", params.paysId);
    }

    const { data, error } = await query.order("nom");

    if (error) throw error;
    return { zones: (data as Zone[]) || [] };
  } catch (error) {
    console.error("Error loading zones:", error);
    return { zones: [], error: "Erreur au chargement des zones" };
  }
}

export async function entrepotsLoader({ params }: { params: { zoneId?: string } }) {
  try {
    let query = supabase.from("entrepots").select("*");

    if (params?.zoneId) {
      query = query.eq("zone_id", params.zoneId);
    }

    const { data, error } = await query.order("nom");

    if (error) throw error;
    return { entrepots: (data as Entrepot[]) || [] };
  } catch (error) {
    console.error("Error loading entrepots:", error);
    return { entrepots: [], error: "Erreur au chargement des entrepôts" };
  }
}
