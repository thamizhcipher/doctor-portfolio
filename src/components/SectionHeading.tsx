type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  invert?: boolean
}

export function SectionHeading({ eyebrow, title, description, invert = false }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className={`text-sm font-semibold uppercase tracking-[0.3em] ${invert ? 'text-[#dbeafe]' : 'text-[#2563eb]'}`}>{eyebrow}</p>
      <h2
        className={`mt-4 font-display text-4xl tracking-tight sm:text-5xl lg:text-6xl ${invert ? 'text-white' : 'text-[#0f172a]'}`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 text-base leading-8 sm:text-lg ${invert ? 'text-[#e8ede5]/85' : 'text-[#475569]'}`}>{description}</p>
      ) : null}
    </div>
  )
}
