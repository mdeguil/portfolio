/**
 * Décor du haut de page : ciel de crépuscule en bandes de couleur fondues par une trame en damier,
 * étoiles qui scintillent et collines en escalier. À placer dans un parent `relative isolate`.
 * Purement décoratif : masqué aux lecteurs d'écran et à l'impression.
 */

// Du haut vers l'horizon : bande de couleur, puis trame de la bande suivante pour la transition.
const bands = [
  { band: 'h-10 bg-dusk-1', dither: 'h-2 bg-dusk-1 bg-dither [--dither:var(--color-dusk-2)]' },
  { band: 'h-8 bg-dusk-2', dither: 'h-2 bg-dusk-2 bg-dither [--dither:var(--color-dusk-3)]' },
  { band: 'h-7 bg-dusk-3', dither: 'h-2 bg-dusk-3 bg-dither [--dither:var(--color-dusk-4)]' },
  { band: 'h-6 bg-dusk-4', dither: 'h-2 bg-dusk-4 bg-dither [--dither:var(--color-dusk-5)]' },
  { band: 'h-5 bg-dusk-5', dither: 'h-2 bg-dusk-5 bg-dither [--dither:var(--color-dusk-6)]' },
  { band: 'h-36 bg-dusk-6', dither: '' },
]

export function DuskScene() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 flex flex-col print:hidden">
      {/* Nuit, avec fondu depuis le fond de la page. */}
      <div className="relative flex-1 bg-surface">
        <div className="absolute inset-0 bg-stars-a motion-safe:animate-twinkle" />
        <div className="absolute inset-0 bg-stars-b motion-safe:animate-twinkle motion-safe:[animation-delay:1.2s]" />
        <div className="absolute inset-x-0 bottom-0 h-2 bg-dither [--dither:var(--color-dusk-1)]" />
      </div>
      {bands.map(({ band, dither }) => (
        <div key={band}>
          <div className={band} />
          {dither && <div className={dither} />}
        </div>
      ))}
      {/* Collines lointaines puis proches, qui rejoignent le fond de la page. */}
      <div className="absolute inset-x-0 bottom-14 h-14 bg-hills-far" />
      <div className="absolute inset-x-0 bottom-8 h-6 bg-hill-far" />
      <div className="absolute inset-x-0 bottom-8 h-10 bg-hills-near" />
      <div className="absolute inset-x-0 bottom-0 h-8 bg-surface" />
    </div>
  )
}
