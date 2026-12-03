// POST /api/idee (M-020) : le propriétaire dépose une idée pour AI STRATEGIST.
// Elle est ajoutée à etat/idees.json (commit sur main), avec une entrée dans etat/journal.json.
// Corps attendu : { texte } (1 à 2000 caractères).

import { enregistrerIdee, reponseJson } from "../../lib/api.mjs";

export async function onRequest({ request, env, data }) {
  if (request.method !== "POST") return reponseJson({ erreur: "Méthode non permise." }, 405);
  return enregistrerIdee({ request, env, email: data.email });
}
