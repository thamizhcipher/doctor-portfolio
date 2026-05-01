import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactElement, ReactNode } from 'react'

type BaseProps = {
  children: ReactNode
  className?: string
  variant?: 'primary' | 'secondary'
}

type AnchorProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }
type NativeButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never }

const styles = {
  primary:
    'bg-[#2563EB] !text-white shadow-[0_16px_34px_rgba(37,99,235,0.24)] hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_20px_42px_rgba(37,99,235,0.3)]',
  secondary:
    'bg-white/76 !text-[#0F172A] ring-1 ring-slate-200 backdrop-blur-sm hover:-translate-y-0.5 hover:bg-white hover:ring-[#2563EB]/30',
}

const baseClass =
  'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition duration-250 focus:outline-none focus:ring-2 focus:ring-[#60A5FA] focus:ring-offset-2'

export function Button(props: AnchorProps): ReactElement
export function Button(props: NativeButtonProps): ReactElement
export function Button(props: AnchorProps | NativeButtonProps) {
  const className = `${baseClass} ${styles[props.variant ?? 'primary']} ${props.className ?? ''}`

  if ('href' in props && props.href) {
    const { children, className: _ignored, variant: _variant, ...rest } = props as AnchorProps
    return (
      <a {...rest} className={className}>
        {children}
      </a>
    )
  }

  const { children, className: _ignored, variant: _variant, ...rest } = props as NativeButtonProps
  return (
    <button {...rest} className={className}>
      {children}
    </button>
  )
}
