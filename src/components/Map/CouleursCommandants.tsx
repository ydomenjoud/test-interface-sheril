import React, {useMemo, useState} from 'react';
import {useReport} from '../../context/ReportContext';
import SearchableSelect from '../utils/SearchableSelect';
import {commandantAsString} from '../../utils/commandant';

// Couleurs choisies à la main pour des commandants précis (clé = numéro du commandant)
export type CouleursParCommandant = Record<number, string>;

type Props = {
    couleurs: CouleursParCommandant;
    onChange: (couleurs: CouleursParCommandant) => void;
    titre: string; // infobulle du titre « Commandants »
    titreRetirer: string; // infobulle du bouton « × »
    // Couleur proposée quand on ajoute un commandant (n = nombre de commandants déjà colorés)
    couleurInitiale: (numero: number, n: number) => string;
};

/**
 * Liste des commandants colorés à la main (sélecteur de couleur, « × » pour retirer) et recherche pour en ajouter
 * un. Sert aux modes de couleur « par alliance » et « par joueur » de la carte.
 */
export default function CouleursCommandants({couleurs, onChange, titre, titreRetirer, couleurInitiale}: Props) {
    const {global} = useReport();
    const [aAjouter, setAAjouter] = useState('');
    const options = useMemo(
        () => (global?.commandants ?? [])
            .filter(c => c && (c.numero ?? 0) > 0 && couleurs[c.numero!] === undefined)
            .map(c => ({value: String(c.numero), label: `${c.nom} (${c.numero})`})),
        [global, couleurs]);

    return (
        <>
            <div style={{color: '#cbd5e1', fontSize: '0.8em', marginTop: 6}} title={titre}>Commandants</div>
            {Object.entries(couleurs).map(([num, couleur]) => (
                <div key={num} style={{display: 'flex', alignItems: 'center', gap: 6, color: '#f1f5f9', fontSize: '0.85em'}}>
                    <input
                        type="color"
                        value={couleur}
                        onChange={(e) => onChange({...couleurs, [num]: e.target.value})}
                        title="Couleur du commandant"
                        style={{width: 26, height: 18, padding: 0, border: '1px solid #334155', background: 'transparent', cursor: 'pointer'}}
                    />
                    <span style={{flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>{commandantAsString(global, Number(num))}</span>
                    <button
                        onClick={() => {
                            const suite = {...couleurs};
                            delete suite[Number(num)];
                            onChange(suite);
                        }}
                        title={titreRetirer}
                        style={{background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '1em', padding: '0 4px'}}
                    >
                        ×
                    </button>
                </div>
            ))}
            {options.length > 0 && (
                <SearchableSelect
                    options={options}
                    value={aAjouter}
                    placeholder="Colorer un commandant…"
                    // SearchableSelect impose 320 px minimum : ici il doit tenir dans le cadre du panneau
                    style={{minWidth: 0, width: '100%', boxSizing: 'border-box', fontSize: '0.85em'}}
                    onChange={(val) => {
                        const num = Number(val);
                        if (!num) return;
                        onChange({...couleurs, [num]: couleurInitiale(num, Object.keys(couleurs).length)});
                        setAAjouter('');
                    }}
                />
            )}
        </>
    );
}
