// Identité visuelle du Sixte 2027 : couleurs et polices utilisées par les pages vitrines.
// Les trois couleurs de la charte sont cream (fonds), blue et pink (couleurs principales).
// Les autres sont dérivées pour les textes, les bordures et les blocs foncés.

export const sixte = {
    cream: '#F3F0E9', // fond principal (charte)
    sand: '#E6E0D3', // fond secondaire, un ton plus foncé que cream
    blue: '#275BB4', // couleur principale (charte)
    blueDeep: '#1A3F80', // bleu foncé pour le survol et les fonds sombres
    pink: '#ED2C79', // couleur principale (charte), pour les accents
    pinkDeep: '#C91C63', // rose foncé pour le survol
    ink: '#14203A', // texte principal et bordures
    inkSoft: '#4B5470', // texte secondaire
    white: '#FFFFFF',
};

export const fonts = {
    // Police de titres : condensée, inspirée des panneaux de stade
    display: '"Big Shoulders Display", "Arial Narrow", sans-serif',
    // Police de texte
    body: '"Archivo", system-ui, sans-serif',
};

// Bordure épaisse réutilisée partout à la place des ombres
export const rule = `2px solid ${sixte.ink}`;
