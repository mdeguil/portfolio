import { useSyncExternalStore } from 'react'
import { isSoundEnabled, subscribeToSound } from '../utils/sound.ts'

/** Indique si les effets sonores sont activés, et se met à jour quand le visiteur change d'avis. */
export function useSoundEnabled() {
  return useSyncExternalStore(subscribeToSound, isSoundEnabled, () => false)
}
