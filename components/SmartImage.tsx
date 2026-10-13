import Image from "next/image";

interface Props {
  src: string;
  alt: string;
  /** Seitenverhältnis-Breite für das CLS-sichere Platzhaltermaß. */
  width: number;
  /** Seitenverhältnis-Höhe für das CLS-sichere Platzhaltermaß. */
  height: number;
  className?: string;
  /** next/image sizes-Attribut, z. B. "(max-width: 768px) 100vw, 33vw". */
  sizes?: string;
  /** true = wichtigstes Bild der Seite (kein Lazy-Loading). */
  priority?: boolean;
}

/**
 * Bild mit CLS-Schutz und Optimierung, wo möglich:
 *
 * - Lokale Pfade ("/media/…", "/…") laufen über next/image (optimiert,
 *   responsive Größen via `sizes`, automatische Breite/Höhe).
 * - Absolute Remote-URLs (ohne remotePatterns in next.config.ts) fallen auf
 *   ein natives <img> mit width/height + Lazy-Loading zurück — kein
 *   Layout-Shift, kein Build-/Laufzeitfehler durch die Bildoptimierung.
 *
 * Hinweis: Die Mediathek ist derzeit leer; sobald redaktionelle Bilder
 * hochgeladen werden, greift automatisch die optimierte Variante.
 */
export default function SmartImage({ src, alt, width, height, className, sizes, priority = false }: Props) {
  if (src.startsWith("/")) {
    return (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : "lazy"}
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      className={className}
    />
  );
}
