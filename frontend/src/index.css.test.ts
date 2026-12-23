/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { compile } from 'tailwindcss'

// Lus sur le disque (tests lancés depuis `frontend/`) : Vitest remplace les CSS importés par un contenu vide.
const indexCss = readFileSync('src/index.css', 'utf8')
const tailwindCss = readFileSync('node_modules/tailwindcss/index.css', 'utf8')

/** Classe CSS générée par Tailwind à partir de nos tokens. */
async function buildUtility(name: string) {
  const compiler = await compile(indexCss, {
    loadStylesheet: async (id) => ({
      path: id,
      base: '',
      content: id === 'tailwindcss' ? tailwindCss : '',
    }),
  })
  return compiler.build([name]).split(`.${name} {`)[1]?.split('}')[0]
}

describe('animations déclenchées à l’écran', () => {
  // Hors de `@theme inline`, ces variables seraient lues sur `:root` : les animations partiraient toutes
  // ensemble dès le chargement, sans que l'élément soit visible.
  it.each(['animate-bar', 'animate-sweep', 'animate-fade'])(
    '%s lit son délai et son état sur l’élément animé',
    async (name) => {
      const rule = await buildUtility(name)
      expect(rule).toContain('var(--delay, 0ms)')
      expect(rule).toContain('var(--play, running)')
    },
  )

  it.each(['animate-bar', 'animate-sweep'])('%s lit sa durée sur l’élément animé', async (name) => {
    expect(await buildUtility(name)).toContain('var(--duration, 600ms)')
  })
})
