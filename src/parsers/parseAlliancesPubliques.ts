import {Alliance} from '../types';

// Page des statistiques du jeu : alliances non secrètes du dernier tour, avec leurs membres
// (le moteur n'y met pas les membres des alliances secrètes, seulement leur nom).
export const URL_ALLIANCES_PUBLIQUES = 'https://sheril.pbem-france.net/stats/alliances.htm';

export interface AlliancesPubliques {
  tour: number;           // tour indiqué par la page (0 si absent)
  alliances: Alliance[];  // alliances non secrètes, dans l'ordre de la page
  secretes: string[];     // noms des alliances secrètes (membres inconnus)
  charge?: string;        // date du chargement (ISO)
}

const texte = (el: Element | null | undefined) =>
  (el?.textContent ?? '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();

// Numéros entre parenthèses : « Nom (12), Autre (7) » → [12, 7]
const numeros = (s: string) => Array.from(s.matchAll(/\((\d+)\)/g), m => Number(m[1]));

/**
 * Lit la page `stats/alliances.htm` : un tableau des alliances non secrètes (Place, Nom, Concepteur,
 * Adhérents, Membres, …), puis un tableau des alliances secrètes (Place, Nom). Les colonnes sont
 * repérées par leur en-tête.
 */
export function parseAlliancesPubliques(html: string): AlliancesPubliques {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const titre = texte(doc.querySelector('title')) || texte(doc.body);
  const tour = Number(/tour\s+(\d+)/i.exec(titre)?.[1] ?? 0);
  const alliances: Alliance[] = [];
  const secretes: string[] = [];

  doc.querySelectorAll('table').forEach(table => {
    const lignes = Array.from(table.querySelectorAll('tr'));
    if (lignes.length === 0) return;
    const entetes = Array.from(lignes[0].querySelectorAll('td, th')).map(c => texte(c).toLowerCase());
    const iNom = entetes.indexOf('nom');
    if (iNom < 0) return;
    const iMembres = entetes.indexOf('membres');
    const iConcepteur = entetes.indexOf('concepteur');
    lignes.slice(1).forEach(tr => {
      const cellules = Array.from(tr.querySelectorAll('td, th'));
      const nom = texte(cellules[iNom]);
      if (!nom) return;
      if (iMembres < 0) {
        secretes.push(nom);
        return;
      }
      const dirigeant = iConcepteur >= 0 ? numeros(texte(cellules[iConcepteur]))[0] ?? 0 : 0;
      alliances.push({
        nom,
        commandants: numeros(texte(cellules[iMembres])),
        createur: dirigeant,
        dirigeant,
        droits: 0,
      });
    });
  });

  if (alliances.length === 0 && secretes.length === 0) {
    throw new Error('Aucune alliance trouvée dans la page.');
  }
  return {tour, alliances, secretes};
}

/**
 * Alliances proposées dans le mode de couleur « par alliance » : celles du joueur (rapport) d'abord,
 * puis les alliances publiques dont il n'est pas membre (même nom = même alliance ; on garde alors
 * les membres du rapport).
 */
export function fusionnerAlliances(miennes: Alliance[], publiques: Alliance[] = []): Alliance[] {
  const noms = new Set(miennes.map(a => a.nom));
  return [...miennes, ...publiques.filter(a => !noms.has(a.nom))];
}
