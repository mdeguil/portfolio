type Callback = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => void

/** Faux IntersectionObserver pour les tests : `trigger` simule l'entrée ou la sortie d'un élément. */
export class MockIntersectionObserver {
  static instances: MockIntersectionObserver[] = []
  elements: Element[] = []
  private readonly callback: Callback

  constructor(callback: Callback) {
    this.callback = callback
    MockIntersectionObserver.instances.push(this)
  }

  observe(element: Element) {
    this.elements.push(element)
  }

  unobserve(element: Element) {
    this.elements = this.elements.filter((observed) => observed !== element)
  }

  disconnect() {
    this.elements = []
  }

  takeRecords() {
    return []
  }

  trigger(element: Element, isIntersecting: boolean) {
    this.callback(
      [{ target: element, isIntersecting } as unknown as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    )
  }

  static triggerAll(element: Element, isIntersecting: boolean) {
    for (const observer of MockIntersectionObserver.instances) {
      if (observer.elements.includes(element)) observer.trigger(element, isIntersecting)
    }
  }

  static install() {
    MockIntersectionObserver.instances = []
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
  }
}
