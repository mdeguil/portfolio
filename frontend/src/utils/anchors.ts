/** Ancre d'un projet dans la section Projets, pour y renvoyer depuis une autre section. */
export function projectAnchor(projectId: string) {
  return `projet-${projectId}`
}

/** Ancre d'une étape dans la section Parcours. */
export function timelineAnchor(entryId: string) {
  return `parcours-${entryId}`
}
