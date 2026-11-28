import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Une clases de Tailwind sin conflictos (lo usan los componentes de shadcn / Animate UI / Magic UI)
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
