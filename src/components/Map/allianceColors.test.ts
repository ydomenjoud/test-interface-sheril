import {AllianceColoring, allianceSetting, colorForOwnership, COULEUR_PARTAGE_DEFAUT, defaultAllianceColor} from './CanvasMap';

describe('couleurs par commandant et systèmes partagés (mode « par alliance »)', () => {
  const alliance = { nom: 'Exemple', commandants: [5, 6], createur: 5, dirigeant: 5, droits: 0 };
  const coloring: AllianceColoring = {
    liste: [alliance],
    reglages: { Exemple: { couleur: '#123456', actif: true } },
    nbMiennes: 1,
    commandants: { 6: '#abcdef', 1: '#111111' },
    couleurPartage: '#222222',
  };
  const couleur = (owners: number[], mode: 'alliance' | 'status' = 'alliance') =>
    colorForOwnership(1, owners, [alliance], [], mode, undefined, coloring);

  it('la couleur d\'un commandant prime sur celle de son alliance', () => {
    expect(couleur([5])).toBe('#123456');
    expect(couleur([6])).toBe('#abcdef');
  });

  it('s\'applique aussi au joueur lui-même', () => {
    expect(couleur([1])).toBe('#111111');
  });

  it('colore les systèmes partagés avec la couleur choisie', () => {
    expect(couleur([5, 6])).toBe('#222222');
    expect(couleur([5, 6], 'status')).toBe('#3b82f6');
    expect(couleur([1, 6], 'status')).toBe(COULEUR_PARTAGE_DEFAUT);
  });

  it('ne change rien hors du mode « par alliance »', () => {
    expect(couleur([6], 'status')).toBe('#3b82f6');
    expect(couleur([1], 'status')).toBe('#10b981');
  });
});

describe('couleurs par défaut du mode « par alliance »', () => {
  it('donne des nuances d\'orange aux alliances dont le joueur n\'est pas membre', () => {
    const oranges = ['#f97316', '#fdba74', '#c2410c', '#e76f51', '#fed7aa'];
    // 2 alliances du joueur, puis les autres
    expect(oranges).not.toContain(defaultAllianceColor(0, 2));
    expect(oranges).not.toContain(defaultAllianceColor(1, 2));
    expect(defaultAllianceColor(0, 2)).toBe('#22c55e');
    expect(defaultAllianceColor(1, 2)).toBe('#84cc16');
    expect(defaultAllianceColor(2, 2)).toBe('#f97316');
    expect(defaultAllianceColor(3, 2)).toBe('#fdba74');
  });

  it('garde la couleur enregistrée par l\'utilisateur', () => {
    const reglages = { Exemple: { couleur: '#123456', actif: false } };
    expect(allianceSetting(reglages, 'Exemple', 5, 1)).toEqual({ couleur: '#123456', actif: false });
    expect(allianceSetting(reglages, 'Autre', 1, 1)).toEqual({ couleur: '#f97316', actif: true });
  });
});
