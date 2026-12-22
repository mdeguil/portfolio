import '@testing-library/jest-dom/vitest'

// jsdom n'a pas de WebGL et l'annonce dans la console : on répond comme un navigateur sans WebGL.
HTMLCanvasElement.prototype.getContext = (() => null) as typeof HTMLCanvasElement.prototype.getContext
