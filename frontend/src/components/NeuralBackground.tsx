import { useEffect, useRef } from 'react'
import { canAnimate } from '../utils/motion.ts'
import { startNeuralNetwork } from '../utils/neuralNetwork.ts'

type NeuralBackgroundProps = {
  /** Vrai pendant que l'agent travaille : les signaux du réseau s'accélèrent. */
  isBusy: boolean
}

/**
 * Réseau de neurones animé, en fond du haut de page (décor). Il suit le pointeur, s'arrête hors de l'écran,
 * et se fige en une image fixe si le visiteur a demandé de réduire les animations.
 */
export function NeuralBackground({ isBusy }: NeuralBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // Lu à chaque image par le réseau, sans le relancer.
  const isBusyRef = useRef(isBusy)
  useEffect(() => {
    isBusyRef.current = isBusy
  })

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    return startNeuralNetwork(canvas, context, { isAnimated: canAnimate(), isBusy: () => isBusyRef.current })
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full mask-fade-y print:hidden"
    />
  )
}
