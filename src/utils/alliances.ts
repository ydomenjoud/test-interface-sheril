import {Alliance, AllianceGlobale} from '../types';

/**
 * Alliances proposées dans le mode de couleur « par alliance » : celles du joueur (rapport) d'abord,
 * puis les alliances non secrètes de data.xml dont il n'est pas membre (même nom = même alliance ;
 * on garde alors les membres du rapport). Les alliances secrètes de data.xml n'ont pas de membres.
 */
export function fusionnerAlliances(miennes: Alliance[], globales: AllianceGlobale[] = []): Alliance[] {
  const noms = new Set(miennes.map(a => a.nom));
  const publiques = globales
    .filter(a => !a.secrete && !noms.has(a.nom))
    .map(a => ({
      nom: a.nom,
      commandants: a.membres,
      createur: a.dirigeant ?? 0,
      dirigeant: a.dirigeant ?? 0,
      droits: 0,
    }));
  return [...miennes, ...publiques];
}
