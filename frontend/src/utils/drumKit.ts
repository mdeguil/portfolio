/** Instruments de la boucle de la section Passions, synthétisés par le navigateur (aucun fichier son). */

export const STEPS = 8
/** Une case dure une croche à 104 battements par minute. */
export const STEP_SECONDS = 60 / 104 / 2

export const voices = [
  { id: 'cloche', label: 'Cloche' },
  { id: 'basse', label: 'Basse' },
  { id: 'charley', label: 'Charley' },
  { id: 'caisse', label: 'Caisse claire' },
  { id: 'kick', label: 'Grosse caisse' },
] as const

export type VoiceId = (typeof voices)[number]['id']

/** Cases allumées de chaque instrument. */
export type Pattern = Record<VoiceId, readonly boolean[]>

function steps(drawing: string) {
  return Array.from(drawing, (character) => character === 'x')
}

export const startPattern: Pattern = {
  cloche: steps('x..x..x.'),
  basse: steps('x..x.x..'),
  charley: steps('x.x.x.xx'),
  caisse: steps('..x...x.'),
  kick: steps('x...xx..'),
}

export const emptyPattern: Pattern = {
  cloche: steps('........'),
  basse: steps('........'),
  charley: steps('........'),
  caisse: steps('........'),
  kick: steps('........'),
}

export function toggleStep(pattern: Pattern, voice: VoiceId, step: number): Pattern {
  return { ...pattern, [voice]: pattern[voice].map((isOn, index) => (index === step ? !isOn : isOn)) }
}

// Une note par case, toutes dans la gamme pentatonique de la mineur : n'importe quel dessin sonne juste.
const bellNotes = [659.3, 587.3, 523.3, 784, 659.3, 880, 784, 1046.5]
const bassNotes = [55, 55, 65.4, 82.4, 73.4, 73.4, 98, 82.4]

type DrumKit = {
  play: (voice: VoiceId, step: number, time: number) => void
  /** Coupe le son, notes déjà programmées comprises. */
  dispose: () => void
}

export function createDrumKit(context: AudioContext): DrumKit {
  const output = context.createDynamicsCompressor()
  const volume = context.createGain()
  volume.gain.value = 0.55
  output.connect(volume).connect(context.destination)

  const noise = context.createBuffer(1, context.sampleRate * 0.3, context.sampleRate)
  const samples = noise.getChannelData(0)
  for (let index = 0; index < samples.length; index++) samples[index] = Math.random() * 2 - 1

  /** Enveloppe percussive : attaque immédiate, puis extinction en `seconds`. */
  const hit = (time: number, level: number, seconds: number) => {
    const gain = context.createGain()
    gain.gain.setValueAtTime(level, time)
    gain.gain.exponentialRampToValueAtTime(0.001, time + seconds)
    gain.connect(output)
    return gain
  }

  const playTone = (type: OscillatorType, frequency: number, time: number, level: number, seconds: number) => {
    const oscillator = context.createOscillator()
    oscillator.type = type
    oscillator.frequency.setValueAtTime(frequency, time)
    oscillator.connect(hit(time, level, seconds))
    oscillator.start(time)
    oscillator.stop(time + seconds)
    return oscillator
  }

  const playNoise = (type: BiquadFilterType, frequency: number, time: number, level: number, seconds: number) => {
    const source = context.createBufferSource()
    const filter = context.createBiquadFilter()
    source.buffer = noise
    filter.type = type
    filter.frequency.value = frequency
    source.connect(filter).connect(hit(time, level, seconds))
    source.start(time)
    source.stop(time + seconds)
  }

  return {
    play(voice, step, time) {
      switch (voice) {
        case 'cloche': {
          const note = bellNotes[step] ?? 659.3
          playTone('sine', note, time, 0.28, 0.7)
          playTone('sine', note * 2.76, time, 0.07, 0.25)
          break
        }
        case 'basse':
          playTone('triangle', bassNotes[step] ?? 55, time, 0.8, 0.32)
          break
        case 'charley':
          playNoise('highpass', 7500, time, 0.22, 0.05)
          break
        case 'caisse':
          playNoise('bandpass', 1900, time, 0.75, 0.17)
          playTone('triangle', 190, time, 0.3, 0.1)
          break
        case 'kick':
          playTone('sine', 150, time, 1, 0.28).frequency.exponentialRampToValueAtTime(42, time + 0.11)
          break
      }
    },
    dispose() {
      volume.disconnect()
    },
  }
}
