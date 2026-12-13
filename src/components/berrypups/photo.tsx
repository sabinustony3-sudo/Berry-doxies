import { ImageIcon, PawPrint } from "lucide-react";
import { useEffect, useRef, useState } from "react";
export function Photo({
  src,
  label,
  className = "",
}: {
  src?: string;
  label: string;
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const image = imageRef.current;
    setLoaded(Boolean(image?.complete && image.naturalWidth > 0));
  }, [src]);
  return (
    <div className={`photo ${loaded ? "photo-loaded" : ""} ${className}`}>
      {src ? (
        <img
          ref={imageRef}
          src={src}
          alt={label}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={(e) => {
            e.currentTarget.hidden = true;
            e.currentTarget.parentElement?.classList.add("photo-error");
            setLoaded(false);
          }}
        />
      ) : null}
      <div className={`photo-placeholder ${src ? "photo-fallback" : ""}`}>
        <PawPrint strokeWidth={1} />
        <span>{label}</span>
        <small>PHOTO TO COME</small>
      </div>
    </div>
  );
}
