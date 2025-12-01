import { useState, useEffect } from "react";
import { useLoaderData } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";
import type { Pays, Zone, Entrepot, InsertPays, InsertZone, InsertEntrepot } from "@shared/schema";
import { Plus, Edit2, Trash2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export async function geographieLoader() {
  if (!supabase) {
    return {
      pays: [],
      zones: [],
      entrepots: [],
      error: "Supabase not configured",
    };
  }

  const [paysRes, zonesRes, entrepotsRes] = await Promise.all([
    supabase.from("pays").select("*").order("nom"),
    supabase.from("zones").select("*").order("nom"),
    supabase.from("entrepots").select("*").order("nom"),
  ]);

  return {
    pays: (paysRes.data as Pays[]) || [],
    zones: (zonesRes.data as Zone[]) || [],
    entrepots: (entrepotsRes.data as Entrepot[]) || [],
  };
}

export function GeographiePageComponent() {
  const { toast } = useToast();
  const loaderData = useLoaderData() as Awaited<ReturnType<typeof geographieLoader>>;

  const [pays, setPays] = useState<Pays[]>(loaderData.pays || []);
  const [zones, setZones] = useState<Zone[]>(loaderData.zones || []);
  const [entrepots, setEntrepots] = useState<Entrepot[]>(loaderData.entrepots || []);

  const [selectedPays, setSelectedPays] = useState<string | null>(null);
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  // Filter zones by selected country
  const filteredZones = zones.filter((z) => !selectedPays || z.pays_id === selectedPays);

  // Filter warehouses by selected zone
  const filteredEntrepots = entrepots.filter(
    (e) => !selectedZone || e.zone_id === selectedZone
  );

  // Add new country
  const handleAddPays = async () => {
    if (!supabase) {
      toast({
        title: "Erreur",
        description: "Supabase n'est pas configuré",
        variant: "destructive",
      });
      return;
    }

    const name = prompt("Nom du pays:");
    const code = prompt("Code du pays (ex: FR):");
    if (!name || !code) return;

    setLoading(true);
    try {
      const { error } = await supabase.from("pays").insert({
        nom: name,
        code: code.toUpperCase(),
        actif: true,
      } as InsertPays);

      if (error) throw error;

      const { data } = await supabase
        .from("pays")
        .select("*")
        .order("nom");
      setPays((data as Pays[]) || []);
      toast({
        title: "Succès",
        description: "Pays ajouté avec succès",
      });
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Add new zone
  const handleAddZone = async () => {
    if (!supabase) {
      toast({
        title: "Erreur",
        description: "Supabase n'est pas configuré",
        variant: "destructive",
      });
      return;
    }

    if (!selectedPays) {
      toast({
        title: "Erreur",
        description: "Veuillez sélectionner un pays",
        variant: "destructive",
      });
      return;
    }

    const name = prompt("Nom de la zone:");
    if (!name) return;

    setLoading(true);
    try {
      const { error } = await supabase.from("zones").insert({
        nom: name,
        pays_id: selectedPays,
        actif: true,
      } as InsertZone);

      if (error) throw error;

      const { data } = await supabase.from("zones").select("*").order("nom");
      setZones((data as Zone[]) || []);
      toast({
        title: "Succès",
        description: "Zone ajoutée avec succès",
      });
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Add new warehouse
  const handleAddEntrepot = async () => {
    if (!supabase) {
      toast({
        title: "Erreur",
        description: "Supabase n'est pas configuré",
        variant: "destructive",
      });
      return;
    }

    if (!selectedZone || !selectedPays) {
      toast({
        title: "Erreur",
        description: "Veuillez sélectionner un pays et une zone",
        variant: "destructive",
      });
      return;
    }

    const name = prompt("Nom de l'entrepôt:");
    if (!name) return;

    setLoading(true);
    try {
      const { error } = await supabase.from("entrepots").insert({
        nom: name,
        pays_id: selectedPays,
        zone_id: selectedZone,
        actif: true,
      } as InsertEntrepot);

      if (error) throw error;

      const { data } = await supabase
        .from("entrepots")
        .select("*")
        .order("nom");
      setEntrepots((data as Entrepot[]) || []);
      toast({
        title: "Succès",
        description: "Entrepôt ajouté avec succès",
      });
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Delete functions
  const handleDeletePays = async (id: string) => {
    if (!supabase) return;
    if (!confirm("Êtes-vous sûr?")) return;
    setLoading(true);
    try {
      const { error } = await supabase.from("pays").delete().eq("id", id);
      if (error) throw error;
      setPays(pays.filter((p) => p.id !== id));
      toast({ title: "Supprimé", description: "Pays supprimé avec succès" });
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteZone = async (id: string) => {
    if (!supabase) return;
    if (!confirm("Êtes-vous sûr?")) return;
    setLoading(true);
    try {
      const { error } = await supabase.from("zones").delete().eq("id", id);
      if (error) throw error;
      setZones(zones.filter((z) => z.id !== id));
      toast({ title: "Supprimé", description: "Zone supprimée avec succès" });
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEntrepot = async (id: string) => {
    if (!supabase) return;
    if (!confirm("Êtes-vous sûr?")) return;
    setLoading(true);
    try {
      const { error } = await supabase.from("entrepots").delete().eq("id", id);
      if (error) throw error;
      setEntrepots(entrepots.filter((e) => e.id !== id));
      toast({ title: "Supprimé", description: "Entrepôt supprimé avec succès" });
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6" data-testid="geographie-page">
      <div>
        <h1 className="text-3xl font-bold text-base-content">Hiérarchie géographique</h1>
        <p className="text-base-content/60 mt-1">
          Gérez les pays, zones et entrepôts
        </p>
      </div>

      {supabase === null && (
        <div className="alert alert-warning">
          <AlertCircle className="w-6 h-6" />
          <span>Supabase non configuré. Veuillez ajouter VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY aux variables d'environnement.</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Column 1: Pays */}
        <div className="card bg-base-100 border border-base-300">
          <div className="card-body p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-base-content">Pays</h2>
              <button
                className="btn btn-primary btn-sm gap-2"
                onClick={handleAddPays}
                disabled={loading}
                data-testid="button-add-pays"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {pays.length === 0 ? (
                <p className="text-base-content/60 text-sm">Aucun pays</p>
              ) : (
                pays.map((p) => (
                  <div
                    key={p.id}
                    className={`p-3 rounded-lg cursor-pointer transition ${
                      selectedPays === p.id
                        ? "bg-primary text-primary-content"
                        : "bg-base-200 hover:bg-base-300"
                    }`}
                    onClick={() => setSelectedPays(p.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">{p.nom}</p>
                        <p className="text-sm opacity-75">{p.code}</p>
                      </div>
                      <button
                        className="btn btn-ghost btn-xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeletePays(p.id);
                        }}
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Column 2: Zones */}
        <div className="card bg-base-100 border border-base-300">
          <div className="card-body p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-base-content">Zones</h2>
              <button
                className="btn btn-primary btn-sm gap-2"
                onClick={handleAddZone}
                disabled={loading || !selectedPays}
                data-testid="button-add-zone"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredZones.length === 0 ? (
                <p className="text-base-content/60 text-sm">
                  {selectedPays ? "Aucune zone" : "Sélectionnez un pays"}
                </p>
              ) : (
                filteredZones.map((z) => (
                  <div
                    key={z.id}
                    className={`p-3 rounded-lg cursor-pointer transition ${
                      selectedZone === z.id
                        ? "bg-primary text-primary-content"
                        : "bg-base-200 hover:bg-base-300"
                    }`}
                    onClick={() => setSelectedZone(z.id)}
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">{z.nom}</p>
                      <button
                        className="btn btn-ghost btn-xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteZone(z.id);
                        }}
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Column 3: Entrepots */}
        <div className="card bg-base-100 border border-base-300">
          <div className="card-body p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-base-content">Entrepôts</h2>
              <button
                className="btn btn-primary btn-sm gap-2"
                onClick={handleAddEntrepot}
                disabled={loading || !selectedZone}
                data-testid="button-add-entrepot"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredEntrepots.length === 0 ? (
                <p className="text-base-content/60 text-sm">
                  {selectedZone ? "Aucun entrepôt" : "Sélectionnez une zone"}
                </p>
              ) : (
                filteredEntrepots.map((e) => (
                  <div key={e.id} className="p-3 rounded-lg bg-base-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">{e.nom}</p>
                        {e.surface_m2 && (
                          <p className="text-sm opacity-75">{e.surface_m2}m²</p>
                        )}
                      </div>
                      <button
                        className="btn btn-ghost btn-xs"
                        onClick={() => handleDeleteEntrepot(e.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
