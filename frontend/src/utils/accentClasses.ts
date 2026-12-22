/** Couleur propre à un projet, inspirée de son interface. */
export type Accent = 'teal' | 'red' | 'violet' | 'yellow' | 'green' | 'slate' | 'orange'

/** Fond derrière la capture du projet. */
export const accentPanelClasses: Record<Accent, string> = {
  teal: 'bg-accent-teal',
  red: 'bg-accent-red',
  violet: 'bg-accent-violet',
  yellow: 'bg-accent-yellow',
  green: 'bg-accent-green',
  slate: 'bg-accent-slate',
  orange: 'bg-accent-orange',
}

/** Repère du projet dans la section Compétences. */
export const accentBorderClasses: Record<Accent, string> = {
  teal: 'border-accent-teal',
  red: 'border-accent-red',
  violet: 'border-accent-violet',
  yellow: 'border-accent-yellow',
  green: 'border-accent-green',
  slate: 'border-accent-slate',
  orange: 'border-accent-orange',
}
