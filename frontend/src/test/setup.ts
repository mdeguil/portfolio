import '@testing-library/jest-dom/vitest'

// jsdom n'a ni canvas 2D ni WebGL et l'annonce dans la console : on répond comme un navigateur sans canvas.
HTMLCanvasElement.prototype.getContext = (() => null) as typeof HTMLCanvasElement.prototype.getContext
