import '@testing-library/jest-dom/vitest'

// jsdom ne sait pas dessiner : sans ce bouchon, chaque `getContext` afficherait une erreur « Not implemented ».
// Les composants qui dessinent (réseau du haut de page) ne font rien quand le contexte est absent.
Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', { value: () => null })
