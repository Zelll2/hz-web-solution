import type { ReactNode } from 'react'

type Props = {
  eyebrow?: string
  title: string
  description?: ReactNode
  align?: 'left' | 'center'
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: Props) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left'
  return (
    <div className={`${alignClass} mx-auto max-w-2xl`}>
      {eyebrow ? (
        <p className="text-sm font-medium tracking-wide text-hz-navy/80">{eyebrow}</p>
      ) : null}
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <div className="mt-3 text-base leading-relaxed text-slate-600">{description}</div>
      ) : null}
    </div>
  )
}

