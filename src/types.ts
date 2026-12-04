export type XY = { x: number; y: number };

export type Note = {
    id: string;
    text: string;
    tag?: string;
    color: string;
    date: number;
};

export type Zone = {
    id: string;
    x: number; // ligne (coin haut-gauche)
    y: number; // colonne (coin haut-gauche)
    width: number; // nombre de colonnes (axe y)
    height: number; // nombre de lignes (axe x)
    label?: string;
    borderColor: string;
    bgColor: string;
};

export type Range = {min: number, max: number};

export type Race = {
    id: number;
    nom: string;
    couleur?: string
    graviteSupporte: Range;
    temperatureSupporte: Range;
    radiationSupporte: Range;
};

export type Marchandise = { code: number; nom: string };
export type Commandant = { numero?: number; nom?: string; raceId?: number; }

export type TypeLieutenant = 0 | 1; // 0 = héros (flotte), 1 = gouverneur (système)
export type CompetenceLieutenant = { comp: number; val: number };
export type Lieutenant = {
    nom: string;
    type: TypeLieutenant;
    pos: string; // "-1" = réserve, "0_X_Y" = système, nombre = numéro de flotte
    raceId: number;
    niv: number;
    exp: number;
    valeur: number;
    att: number; def: number; mar: number; mor: number; vit: number;
    competences: CompetenceLieutenant[];
};

export type TechCaracteristique = { code: number; value: number };
export type TechMarchandise = { code: number; nb: number };
export type TechArme = { degat_bouclier: number; degat_coque: number; degat_sol: number; portee: number; vitesse: number };

// Spécification d'une technologie (utile pour les composants de vaisseaux)
export type TechSpecification = {
    pc?: number;   // emprise en cases dans le plan
    case?: number;   // emprise en cases dans le plan
    min?: number;    // coût minerai unitaire
    prix?: number;   // coût argent unitaire
    type?: string;   // ex: 'arme'
};

export type Technologie = {
    base: string; code: string; niv: number; nom: string; type: 0 | 1; // 0 batiment, 1 composant
    recherche: number; description?: string; parents: string[]; caracteristiques: TechCaracteristique[]; marchandises?: TechMarchandise[];
    specification?: TechSpecification;
    arme?: TechArme;
    publique?: boolean;
};

// Composants d'un plan de vaisseau
export type PlanComposant = { code: string; nb: number };
// Plan de vaisseau (public ou privé)
export type PlanVaisseau = {
    nom: string;
    concepteur?: number;
    marque?: string;
    tour?: number;
    taille?: number;
    vitesse?: number;
    pc?: number;
    minerai?: number;
    prix?: number; // centaures/prix
    ap?: number;
    as?: number;
    royalties?: number;
    composants: PlanComposant[];
};

// Règle de taille des vaisseaux (détermination taille/vitesse via total des cases)
export type VaisseauTailleRule = {
    minCase: number;
    maxCase: number;
    taille: number;
    vitesse: number;
};

export type ModificateurStabilite = {
    distance: number;
    modif: number;
};

export type Planete = {
    num: number;
    proprietaire?: number;
    pdc: number; // points de construction
    minerai?: number;
    prodMinerai?: number;
    batiments: { techCode: string; count: number }[];
    populations: {
        raceId: number;
        nb: number,
        growth: number,
        max: number
    }[];
    tax: number,
    atmosphere: number,
    gravity: number,
    radiation: number,
    temperature: number,
    terraformation: number,
    size: number,
    stab: number;
};

export interface SystemBase {
    nom: string;
    pos: XY;
    typeEtoile: number;
    nbPla: number;
    pdc?: number;
    proprietaires: number[]; // PROPRIO list
    politique?: number;
    entretien?: number;
    revenu?: number;
    bcont?: number;
    besp?: number;
    btech?: number;
    pop?: number;
    popMax?: number;
}

export interface MarchandiseData {
    code: number;
    stock: number;
    prod: number;
}

export interface SystemeJoueur extends SystemBase {
    type: 'joueur';
    planetes: Planete[];
    revenuEstime: number;
    scan: number;
    marchandises?: MarchandiseData[];
    evostab: { t: string, v: number }[];
    constructionsEnCours?: ConstructionEnCours[];
}

// Construction commencée et pas terminée (rapport XML : <s><constructions><construction …/>)
export interface ConstructionEnCours {
    type: 'building' | 'ship';
    code: string;          // code du bâtiment, ou nom du plan de vaisseau
    nombre: number;        // unités restant à sortir
    pdcRestants: number;   // PDC encore nécessaires pour tout le lot
    pdcEffectues: number;  // PDC déjà acquis
    planete?: number;      // numéro de planète (0-based) ; absent = non précisé
}

export interface SystemeDetecte extends SystemBase {
    type: 'detecte';
    tour?: number; // tour du rapport où le système a été vu pour la dernière fois (inconnu pour les anciennes données)
}

export interface FlotteBase {
    type: 'joueur' | 'detecte';
    num: number;
    nom: string;
    pos: XY;
    nbVso: number;
    proprio: number;
}

export interface FlotteJoueur extends FlotteBase {
    type: 'joueur';
    direction?: XY;
    directive: string | number;
    vitesse: number;
    ap?: number;
    as?: number;
    scan: number;
    nbVso: number;
    vaisseaux: { type: string; plan: string; nb?: number; puissance?: string }[];
}

export interface FlotteDetectee extends FlotteBase {
    type: 'detecte';
    puiss: 'faible' | 'moyenne' | 'grande' | string;
}

// Stratégie de combat du joueur (règle 5.4) : le nom est l'identifiant utilisé
// dans l'ordre de déplacement (champ stratégie)
export interface Strategie {
    nom: string;
    agressivite: number;  // 0=Pillage 1=Fuyard 2=Prudent 3=Normal 4=Combatif 5=Rage
    cible: number;        // 0=aucune 1=chasseur 2=bombardier 3=cargo
}

export interface Alliance {
    createur: number;
    dirigeant: number;
    droits: number,
    nom: string;
    commandants: number[];
}

export type CombatKind = 'spatial' | 'planetary';

export type CombatDetailBlock = {
    plain: string;
    html: string;
};

export type CombatEvent = {
    id: string;
    kind: CombatKind;
    pos: XY;
    systemName?: string;
    playerFleet?: string;
    enemyFleet?: string;
    enemyCommander?: string;
    planetsCaptured?: number;
    summary: string;
    details: CombatDetailBlock[];
};

export type Rapport = {
    tour: number;
    joueur: {
        numero: number;
        nom: string;
        raceId: number;
        reputation: string;
        statut: string;
        puissance: number;
        argent: number;
        capitale: XY;
        alliances: Alliance[]; // aliances
        pna: number[]; // ids PNA
    };
    technologiesAtteignables: string[];
    technologiesConnues: string[];
    systemesJoueur: SystemeJoueur[];
    systemesDetectes: SystemeDetecte[]; // détections de ce rapport fusionnées avec celles des rapports précédents
    systemesDetectesDuTour: SystemeDetecte[]; // détections de ce rapport uniquement
    flottesJoueur: FlotteJoueur[];
    flottesDetectees: FlotteDetectee[];
    plansVaisseaux: PlanVaisseau[];
    budgetTechnologique: number;
    lieutenants: Lieutenant[];
    combats: CombatEvent[];
    strategies?: Strategie[]; // stratégies de combat du joueur (section STRATEGIES du rapport)
};
export type SystemData = {
    nom: string;
    pos: XY;
}

// Alliance listée dans data.xml (section <alliances>) : une alliance secrète n'a que son nom
export interface AllianceGlobale {
    nom: string;
    secrete: boolean;
    numero?: number;
    dirigeant?: number;
    type?: string;
    membres: number[];
}

export type GlobalData = {
    commandants: Commandant[];
    technologies: Technologie[];
    races: Race[];
    marchandises: Marchandise[];
    politiques: Record<number, string>;
    competencesLieutenants: Record<number, string>;
    caracteristiquesBatiment: Record<number, string>;
    caracteristiquesComposant: Record<number, string>;
    plansPublic: PlanVaisseau[];
    tailleVaisseaux: VaisseauTailleRule[];
    modificateursStabilite: ModificateurStabilite[];
    modificateursStabiliteTaxation: { taxation: number, modif: number }[];
    systemes: SystemData[];
    alliances?: AllianceGlobale[]; // absent si le data.xml du serveur n'a pas encore de section <alliances>
};
