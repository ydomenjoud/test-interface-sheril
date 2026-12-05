import {allianceSetting, defaultAllianceColor} from './CanvasMap';

describe('couleurs par défaut du mode « par alliance »', () => {
  it('donne des nuances d\'orange aux alliances dont le joueur n\'est pas membre', () => {
    const oranges = ['#f97316', '#fdba74', '#c2410c', '#e76f51', '#fed7aa'];
    // 2 alliances du joueur, puis les autres
    expect(oranges).not.toContain(defaultAllianceColor(0, 2));
    expect(oranges).not.toContain(defaultAllianceColor(1, 2));
    expect(defaultAllianceColor(2, 2)).toBe('#f97316');
    expect(defaultAllianceColor(3, 2)).toBe('#fdba74');
  });

  it('garde la couleur enregistrée par l\'utilisateur', () => {
    const reglages = { Exemple: { couleur: '#123456', actif: false } };
    expect(allianceSetting(reglages, 'Exemple', 5, 1)).toEqual({ couleur: '#123456', actif: false });
    expect(allianceSetting(reglages, 'Autre', 1, 1)).toEqual({ couleur: '#f97316', actif: true });
  });
});
