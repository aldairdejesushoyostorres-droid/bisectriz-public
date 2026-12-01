// Shown on the old address while the new platform is built. It names no brand
// (neither the old one nor the new one) and says the same thing in both languages.

function Figure() {
  // A circle inscribed in a square, with its diagonal: a first construction.
  return (
    <svg viewBox="0 0 120 120" className="h-20 w-20 text-figure" aria-hidden="true" fill="none">
      <rect x="10" y="10" width="100" height="100" stroke="var(--color-rule)" strokeWidth="1" />
      <circle
        cx="60" cy="60" r="50" stroke="currentColor" strokeWidth="1.5"
        pathLength="1" className="notice-draw"
        transform="rotate(-90 60 60)"
      />
      <line
        x1="10" y1="110" x2="110" y2="10" stroke="currentColor" strokeWidth="1"
        pathLength="1" className="notice-draw notice-draw-late"
      />
    </svg>
  )
}

export default function ClosedNotice() {
  return (
    <main className="flex min-h-dvh items-center px-6 py-16 font-sans sm:px-10">
      <div className="mx-auto w-full max-w-xl">
        <Figure />

        <section lang="es" className="mt-12">
          <h1 className="text-4xl font-semibold leading-[1.1] tracking-[-0.025em] text-ink sm:text-5xl">
            Estamos construyendo algo nuevo.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink/85">
            Esta plataforma de práctica de matemáticas cerró. Estamos preparando
            una versión nueva, para cualquier estudiante, y pronto la publicaremos aquí.
          </p>
        </section>

        <hr className="my-10 w-16 border-0 border-t border-rule" />

        <section lang="en">
          <h2 className="text-2xl font-semibold leading-tight tracking-[-0.015em] text-quiet">
            We’re building something new.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-quiet">
            This math practice platform has closed. We’re preparing a new version,
            open to every student, and we’ll publish it here soon.
          </p>
        </section>
      </div>
    </main>
  )
}
