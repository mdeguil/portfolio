import { useEffect, useRef } from 'react'

/** Le temps du motif repart de zéro à cette période (s), pour garder assez de précision sur les GPU mobiles. */
const TIME_PERIOD = 1800
/** Instant de départ du motif, pour ne pas commencer sur une image trop uniforme. */
const TIME_OFFSET = 40

/** Résolution du rendu par rapport à la taille affichée : le motif est flou par nature, inutile de le calculer en pleine définition. */
const RENDER_SCALE = 0.5

const VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

// Aurore cyan et bleu nuit : bruit fractal déformé par lui-même, repoussé autour du pointeur.
const FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_pointer;
uniform float u_pointer_strength;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p *= 2.0;
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float aspect = u_resolution.x / u_resolution.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 pointer = vec2(u_pointer.x * aspect, u_pointer.y);

  float t = u_time * 0.04;
  vec2 away = p - pointer;
  vec2 push = away * exp(-dot(away, away) * 5.0) * u_pointer_strength;

  vec2 q = vec2(fbm(p * 1.4 + vec2(t, 0.0)), fbm(p * 1.4 + vec2(5.2, -t)));
  vec2 r = vec2(
    fbm(p * 1.2 + 2.0 * q + vec2(1.7, 9.2) + 0.6 * t - push * 2.5),
    fbm(p * 1.2 + 2.0 * q + vec2(8.3, 2.8) - 0.4 * t - push * 2.5)
  );
  float f = fbm(p * 1.1 + 2.2 * r);

  vec3 surface = vec3(0.039);
  vec3 night = vec3(0.02, 0.11, 0.18);
  vec3 cyan = vec3(0.133, 0.827, 0.933);

  vec3 color = mix(surface, night, smoothstep(0.25, 0.75, f));
  color = mix(color, cyan, smoothstep(0.6, 1.0, f) * 0.35 + length(r) * 0.04);
  color += cyan * exp(-dot(away, away) * 12.0) * u_pointer_strength * 0.08;

  // Fondu vers le fond de la page en bas et sur les côtés.
  float fade = smoothstep(0.0, 0.55, uv.y) * smoothstep(0.0, 0.25, uv.x) * smoothstep(1.0, 0.75, uv.x);
  gl_FragColor = vec4(mix(surface, color, fade), 1.0);
}
`

type Renderer = {
  draw: (time: number, pointer: [number, number], strength: number) => void
  resize: () => void
  dispose: () => void
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

function createRenderer(canvas: HTMLCanvasElement): Renderer | null {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
  if (!gl) return null

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
  const program = gl.createProgram()
  if (!vertex || !fragment || !program) return null
  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)

  // Un triangle qui couvre tout l'écran.
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'a_position')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

  const uniforms = {
    resolution: gl.getUniformLocation(program, 'u_resolution'),
    time: gl.getUniformLocation(program, 'u_time'),
    pointer: gl.getUniformLocation(program, 'u_pointer'),
    strength: gl.getUniformLocation(program, 'u_pointer_strength'),
  }

  return {
    resize() {
      const width = Math.max(1, Math.round(canvas.clientWidth * RENDER_SCALE))
      const height = Math.max(1, Math.round(canvas.clientHeight * RENDER_SCALE))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        gl.viewport(0, 0, width, height)
      }
    },
    draw(time, pointer, strength) {
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height)
      gl.uniform1f(uniforms.time, time)
      gl.uniform2f(uniforms.pointer, pointer[0], pointer[1])
      gl.uniform1f(uniforms.strength, strength)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vertex)
      gl.deleteShader(fragment)
    },
  }
}

/**
 * Fond animé en WebGL (aurore qui ondule et s'écarte autour de la souris), à placer dans un parent `relative`.
 * Animation en pause hors de l'écran ou onglet caché ; image fixe avec « réduire les animations » ;
 * sans WebGL, le canvas est masqué (`hidden`) et le fond de la page reste visible.
 */
export function ShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let renderer = createRenderer(canvas)
    if (!renderer) {
      canvas.hidden = true
      return
    }

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    // Position visée et position affichée du pointeur (lissée), en coordonnées 0..1, y vers le haut.
    const target = { x: 0.5, y: 0.5, strength: 0 }
    const current = { x: 0.5, y: 0.5, strength: 0 }
    const startedAt = performance.now()
    let frame = 0
    let isVisible = true

    // Avec « réduire les animations », une seule image fixe, redessinée seulement quand la taille change.
    const render = () => {
      frame = 0
      if (!renderer) return
      if (reduceMotion) {
        renderer.draw(TIME_OFFSET, [0.5, 0.5], 0)
        return
      }
      current.x += (target.x - current.x) * 0.06
      current.y += (target.y - current.y) * 0.06
      current.strength += (target.strength - current.strength) * 0.04
      const time = (TIME_OFFSET + (performance.now() - startedAt) / 1000) % TIME_PERIOD
      renderer.draw(time, [current.x, current.y], current.strength)
      schedule()
    }

    const schedule = () => {
      if (frame === 0 && renderer && isVisible && !document.hidden) frame = requestAnimationFrame(render)
    }

    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    // Redimensionner le canvas l'efface : on redessine juste après.
    const handleResize = () => {
      renderer?.resize()
      stop()
      schedule()
    }
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(handleResize)
    resizeObserver?.observe(canvas)
    if (!resizeObserver) window.addEventListener('resize', handleResize)

    const visibilityObserver =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(([entry]) => {
            isVisible = entry?.isIntersecting ?? true
            schedule()
          })
    visibilityObserver?.observe(canvas)

    // Le navigateur peut retirer le contexte WebGL (onglet en arrière-plan sur mobile) : pause, puis reprise.
    const handleContextLost = (event: Event) => {
      event.preventDefault()
      stop()
      renderer = null
    }
    const handleContextRestored = () => {
      renderer = createRenderer(canvas)
      handleResize()
    }
    canvas.addEventListener('webglcontextlost', handleContextLost)
    canvas.addEventListener('webglcontextrestored', handleContextRestored)

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const rect = canvas.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = 1 - (event.clientY - rect.top) / rect.height
      const isInside = x >= 0 && x <= 1 && y >= 0 && y <= 1
      if (isInside) {
        target.x = x
        target.y = y
      }
      target.strength = isInside ? 1 : 0
    }
    // Souris sortie de la fenêtre, ou page qui défile sous une souris immobile : la lueur s'éteint.
    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) target.strength = 0
    }
    const handleScroll = () => {
      target.strength = 0
    }
    if (!reduceMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      document.addEventListener('pointerout', handlePointerOut)
      window.addEventListener('scroll', handleScroll, { passive: true })
    }
    document.addEventListener('visibilitychange', schedule)

    renderer.resize()
    schedule()

    return () => {
      stop()
      resizeObserver?.disconnect()
      window.removeEventListener('resize', handleResize)
      visibilityObserver?.disconnect()
      canvas.removeEventListener('webglcontextlost', handleContextLost)
      canvas.removeEventListener('webglcontextrestored', handleContextRestored)
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerout', handlePointerOut)
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('visibilitychange', schedule)
      renderer?.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 -z-20 h-full w-full print:hidden"
    />
  )
}
