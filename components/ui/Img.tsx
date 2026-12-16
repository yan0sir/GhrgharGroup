import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/cn";

type ImgProps = ImageProps & {
  /** Darkening scrim so text on top stays readable (brief §3.5). */
  overlay?: boolean;
  /** Classes for the wrapper (size, aspect ratio). */
  frameClassName?: string;
};

/**
 * Image in a frame that crops to fill. Give the frame a size or aspect ratio
 * via frameClassName, e.g. "aspect-[4/3]".
 */
export function Img({
  overlay = false,
  frameClassName,
  className,
  alt,
  sizes = "100vw",
  ...props
}: ImgProps) {
  return (
    <div className={cn("relative overflow-hidden bg-stone", frameClassName)}>
      <Image
        fill
        alt={alt}
        sizes={sizes}
        className={cn("object-cover", className)}
        {...props}
      />
      {overlay && (
        <div className="pointer-events-none absolute inset-0 bg-overlay" />
      )}
    </div>
  );
}
