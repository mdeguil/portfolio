/**
 * Effets sonores façon console 8 bits, synthétisés avec la Web Audio API (aucun fichier audio).
 * Coupés par défaut : le visiteur les active avec le bouton de l'en-tête, le choix est retenu
 * dans le navigateur. Sans Web Audio (vieux navigateur, tests), rien ne se joue.
 */

export type SoundEffect = 'select' | 'confirm' | 'power-up'

const STORAGE_KEY = 'portfolio-effets-sonores'

/** Notes (Hz) jouées l'une après l'autre, et durée de chacune (s). */
const effects: Record<SoundEffect, { notes: number[]; step: number }> = {
  select: { notes: [988], step: 0.05 },
  confirm: { notes: [659, 988], step: 0.06 },
  'power-up': { notes: [523, 659, 784, 1047], step: 0.07 },
}

const VOLUME = 0.04

const listeners = new Set<() => void>()
let enabled = readStoredPreference()
let context: AudioContext | null = null

function readStoredPreference() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'on'
  } catch {
    return false
  }
}

export function isSoundEnabled() {
  return enabled
}

export function subscribeToSound(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function setSoundEnabled(value: boolean) {
  enabled = value
  try {
    window.localStorage.setItem(STORAGE_KEY, value ? 'on' : 'off')
  } catch {
    // Stockage indisponible (navigation privée stricte) : le choix vaut pour cette visite.
  }
  for (const listener of listeners) listener()
  if (value) playSound('power-up')
}

function getContext() {
  if (context) return context
  if (typeof window === 'undefined' || typeof window.AudioContext !== 'function') return null
  context = new window.AudioContext()
  return context
}

/** Joue un effet si le son est activé. À appeler depuis une action du visiteur (clic, touche). */
export function playSound(effect: SoundEffect) {
  if (!enabled) return
  const audio = getContext()
  if (!audio) return
  if (audio.state === 'suspended') void audio.resume()

  const { notes, step } = effects[effect]
  const start = audio.currentTime
  notes.forEach((frequency, index) => {
    const oscillator = audio.createOscillator()
    const gain = audio.createGain()
    const noteStart = start + index * step
    oscillator.type = 'square'
    oscillator.frequency.setValueAtTime(frequency, noteStart)
    gain.gain.setValueAtTime(VOLUME, noteStart)
    gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + step)
    oscillator.connect(gain).connect(audio.destination)
    oscillator.start(noteStart)
    oscillator.stop(noteStart + step)
  })
}
