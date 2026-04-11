type ProtoImageProps = {
  seed: string
  width: number
  height: number
  alt?: string
  className?: string
}

export function ProtoImage({ seed, width, height, alt, className }: ProtoImageProps) {
  const src = `https://picsum.photos/seed/${seed}/${width}/${height}`

  return (
    <img
      src={src}
      alt={alt || 'Placeholder image'}
      width={width}
      height={height}
      className={`grayscale ${className || ''}`}
    />
  )
}
