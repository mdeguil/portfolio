const currentYear = new Date().getFullYear()

type FooterProps = {
  name: string
}

export function Footer({ name }: FooterProps) {
  return (
    <footer className="tone-brand">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="border-t border-outline py-6 text-label-sm text-on-surface-muted">
          © {currentYear} {name}. Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}
