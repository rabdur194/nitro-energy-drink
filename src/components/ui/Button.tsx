import type { ButtonHTMLAttributes } from 'react'

const VARIANTS = {
  accent: 'bg-nitro text-black hover:brightness-90',
  light: 'bg-white text-black hover:bg-nitro',
  outline: 'border border-white text-white hover:bg-white hover:text-black',
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant: keyof typeof VARIANTS
}

export function Button({ variant, className = '', ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex h-11 items-center justify-center text-base font-medium whitespace-nowrap transition ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  )
}
