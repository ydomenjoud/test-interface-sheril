import {fusionnerAlliances, parseAlliancesPubliques} from './parseAlliancesPubliques';
import {Alliance} from '../types';

// Extrait au format de la page stats/alliances.htm du jeu (valeurs fictives)
const page = `<HTML><HEAD><TITLE>Alliances non-secrêtes du tour 9</TITLE></HEAD><BODY>
<TABLE><TR><TD><SPAN>Place</SPAN></TD><TD><SPAN>Nom</SPAN></TD><TD><SPAN>Concepteur</SPAN></TD><TD><SPAN>Adhérents</SPAN></TD>
<TD><SPAN>Membres</SPAN></TD><TD><SPAN>Type</SPAN></TD><TD><SPAN>Planètes</SPAN></TD></TR>
<TR><TD><SPAN>1</SPAN></TD><TD>Ligue d'Exemple</TD><TD><span class="race1">Alpha&nbsp;(5)</span></TD><TD>3 <span class='plus'> (+1)</span></TD>
<TD><span>Alpha&nbsp;(5)</span>, <span>Beta Gamma&nbsp;(12)</span>, <span>Delta&nbsp;(40)</span></TD><TD>démocratique</TD><TD>300</TD></TR>
<TR><TD><SPAN>2</SPAN></TD><TD>Pacte : Test (bis)</TD><TD><span>Epsilon&nbsp;(7)</span></TD><TD>2</TD>
<TD><span>Epsilon&nbsp;(7)</span>, <span>Beta Gamma&nbsp;(12)</span></TD><TD>autocratique</TD><TD>150</TD></TR>
</TABLE>
<TABLE><TR><TD><SPAN>Place</SPAN></TD><TD><SPAN>Nom</SPAN></TD></TR>
<TR><TD><SPAN>1</SPAN></TD><TD>Cercle Caché</TD></TR></TABLE></BODY></HTML>`;

describe('parseAlliancesPubliques', () => {
  test('alliances non secrètes avec leurs membres, alliances secrètes par leur nom', () => {
    const r = parseAlliancesPubliques(page);
    expect(r.tour).toBe(9);
    expect(r.alliances).toEqual([
      {nom: "Ligue d'Exemple", commandants: [5, 12, 40], createur: 5, dirigeant: 5, droits: 0},
      {nom: 'Pacte : Test (bis)', commandants: [7, 12], createur: 7, dirigeant: 7, droits: 0},
    ]);
    expect(r.secretes).toEqual(['Cercle Caché']);
  });

  test('page sans tableau d’alliances : erreur', () => {
    expect(() => parseAlliancesPubliques('<html><body>Erreur 404</body></html>')).toThrow();
  });
});

describe('fusionnerAlliances', () => {
  const a = (nom: string, commandants: number[]): Alliance => ({nom, commandants, createur: 0, dirigeant: 0, droits: 0});

  test('les alliances du joueur d’abord, puis les publiques dont il n’est pas membre', () => {
    const miennes = [a('Secrète', [1, 2]), a('Commune', [1, 3])];
    const publiques = [a('Commune', [1, 3, 4]), a('Autre', [8])];
    expect(fusionnerAlliances(miennes, publiques)).toEqual([a('Secrète', [1, 2]), a('Commune', [1, 3]), a('Autre', [8])]);
  });

  test('sans alliances publiques chargées', () => {
    expect(fusionnerAlliances([a('Seule', [1])])).toEqual([a('Seule', [1])]);
  });
});
