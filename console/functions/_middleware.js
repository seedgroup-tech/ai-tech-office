// Entrée de la console : s'applique à TOUTES les requêtes (pages, fichiers, API).
// Accès libre, sans écran de connexion ni code : décision écrite du propriétaire
// du 11 déc. 2026 (« Retire complètement »), après avertissement que toute
// personne ayant le lien voit alors la console. Cloudflare Access est retiré.
// Les décisions et les idées restent attribuées au propriétaire (OWNER_EMAIL).

import { avecEntetes } from "../lib/entetes.mjs";

export async function onRequest(context) {
  const { request, env } = context;
  context.data.email = env.OWNER_EMAIL || "proprietaire";
  const reponse = await context.next();
  return avecEntetes(reponse, new URL(request.url).pathname);
}
