import type { ImgHTMLAttributes } from 'react'
import './Image.css'

export type ImageAspect = '1-1' | '16-9' | '4-3' | 'fill' | 'natural'

export type ImageProps = {
  aspect?: '1-1' | '16-9' | '4-3' | 'fill' | 'natural'
  alt: string
  src: string
  className?: string
} & Omit<ImgHTMLAttributes<HTMLImageElement>, 'alt' | 'src'>

/** Responsive image primitive — Composition guide (code-only). */
export function Image({
  aspect = 'natural',
  alt,
  src,
  className,
  ...rest
}: ImageProps) {
  return (
    <img
      alt={alt}
      src={src}
      className={['sds-image', `sds-image--${aspect}`, className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}

export default Image