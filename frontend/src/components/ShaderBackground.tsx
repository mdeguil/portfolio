import { type RefObject, useEffect, useRef } from 'react'

/** Le temps du motif repart de zéro à cette période (s), pour garder assez de précision sur les GPU mobiles. */
const TIME_PERIOD = 1800
/** Instant de départ du motif, pour ne pas commencer sur une image trop uniforme. */
const TIME_OFFSET = 40

/** Résolution du rendu par rapport à la taille affichée : les fibres sont douces, inutile de les calculer en pleine définition. */
const RENDER_SCALE = 0.75
/** Rayon de l'iris par rapport à la largeur du portrait, et hauteur du visage dans le portrait. */
const IRIS_RADIUS = 0.56
const FACE_HEIGHT = 0.45

const VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

// Iris géant centré sur le portrait : fibres qui rayonnent et ondulent lentement, ton sur ton,
// dans le vert des yeux. Il glisse un peu vers le pointeur, comme un regard.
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
uniform vec2 u_center;
uniform float u_radius;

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

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 ratio = vec2(u_resolution.x / u_resolution.y, 1.0);
  vec2 look = (u_pointer - u_center) * ratio * u_pointer_strength;
  // Distance au centre : 1 au bord de l'iris.
  vec2 p = ((uv - u_center) * ratio - look * 0.07) / u_radius;
  float d = length(p);
  vec2 direction = d > 0.0 ? p / d : vec2(0.0);

  float t = u_time * 0.12;
  float edge = 1.0 + 0.025 * sin(u_time * 0.6);
  float wide = noise(direction * 5.0 + vec2(d * 1.2 - t, d + t * 0.7));
  float fibers = noise(direction * 17.0 + vec2(d * 1.6 - t, t - d * 1.1));
  float threads = noise(direction * 46.0 + vec2(d * 2.0, -d * 1.4 - t));
  float value = wide * 0.35 + fibers * 0.4 + threads * 0.25;

  vec3 base = vec3(0.561, 0.816, 0.690);
  vec3 deep = vec3(0.400, 0.671, 0.533);
  vec3 light = vec3(0.745, 0.918, 0.824);

  vec3 color = mix(deep, light, smoothstep(0.25, 0.75, value));
  // Halo clair derrière la tête, puis anneau plus sombre au bord, comme dans un œil.
  color = mix(color, light, (1.0 - smoothstep(0.25, 0.75, d)) * 0.55);
  color = mix(color, deep, smoothstep(edge - 0.22, edge, d) * 0.7);

  float iris = 1.0 - smoothstep(edge - 0.012, edge + 0.012, d);
  gl_FragColor = vec4(mix(base, color, iris * 0.65), 1.0);
}
`

type Renderer = {
  draw: (time: number, pointer: [number, number], strength: number) => void
  /** Centre (0..1, y vers le haut) et rayon (en hauteurs de canvas) de l'iris. */
  place: (center: [number, number], radius: number) => void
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
  // Pas de `alpha: false` : si une partie du canvas n'est pas peinte, la couleur de la section apparaît, et non du noir.
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' })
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
    center: gl.getUniformLocation(program, 'u_center'),
    radius: gl.getUniformLocation(program, 'u_radius'),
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
    place(center, radius) {
      gl.uniform2f(uniforms.center, center[0], center[1])
      gl.uniform1f(uniforms.radius, radius)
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

type ShaderBackgroundProps = {
  /** Élément au centre du motif (le portrait). Par défaut, le milieu du fond. */
  centerRef?: RefObject<HTMLElement | null>
}

/**
 * Fond animé en WebGL (iris géant autour du portrait), à placer dans un parent `relative isolate` de couleur `bg-iris`.
 * Animation en pause hors de l'écran ou onglet caché ; image fixe avec « réduire les animations » ;
 * sans WebGL, le canvas est masqué (`hidden`) et l'aplat de couleur du parent reste visible.
 */
export function ShaderBackground({ centerRef }: ShaderBackgroundProps) {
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

    const placeIris = () => {
      const area = canvas.getBoundingClientRect()
      const center = centerRef?.current?.getBoundingClientRect()
      if (!center || area.width === 0 || area.height === 0) {
        renderer?.place([0.5, 0.5], 0.5)
        return
      }
      renderer?.place(
        [
          (center.left + center.width / 2 - area.left) / area.width,
          1 - (center.top + center.height * FACE_HEIGHT - area.top) / area.height,
        ],
        (center.width * IRIS_RADIUS) / area.height,
      )
    }

    // Redimensionner le canvas l'efface : on redessine juste après.
    const handleResize = () => {
      renderer?.resize()
      placeIris()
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
    placeIris()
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
  }, [centerRef])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 -z-10 h-full w-full print:hidden"
    />
  )
}
