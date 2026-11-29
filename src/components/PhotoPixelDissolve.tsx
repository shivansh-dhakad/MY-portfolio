interface PhotoPixelDissolveProps {
  src: string
  alt: string
}

// The portrait sits on the page with no frame, glow or particles around it.
export default function PhotoPixelDissolve({ src, alt }: PhotoPixelDissolveProps) {
  return (
    <div className="photo-organic-container">
      <img
        src={src}
        alt={alt}
        width={480}
        height={600}
        fetchPriority="high"
        decoding="async"
        className="photo-organic-img"
      />
    </div>
  )
}