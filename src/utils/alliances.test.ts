import {fusionnerAlliances} from './alliances';
import {Alliance, AllianceGlobale} from '../types';

const a = (nom: string, commandants: number[]): Alliance => ({nom, commandants, createur: 0, dirigeant: 0, droits: 0});
const g = (nom: string, membres: number[], secrete = false): AllianceGlobale => ({nom, membres, secrete, dirigeant: membres[0]});

describe('fusionnerAlliances', () => {
  test('les alliances du joueur d’abord, puis les publiques dont il n’est pas membre', () => {
    const miennes = [a('Secrète', [1, 2]), a('Commune', [1, 3])];
    const globales = [g('Commune', [1, 3, 4]), g('Autre', [8, 9]), g('Cachée', [], true)];
    expect(fusionnerAlliances(miennes, globales)).toEqual([
      a('Secrète', [1, 2]),
      a('Commune', [1, 3]),
      {nom: 'Autre', commandants: [8, 9], createur: 8, dirigeant: 8, droits: 0},
    ]);
  });

  test('sans alliances dans data.xml', () => {
    expect(fusionnerAlliances([a('Seule', [1])])).toEqual([a('Seule', [1])]);
  });
});
