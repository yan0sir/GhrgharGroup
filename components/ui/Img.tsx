import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/cn";
import { motion } from "@/lib/motion/attrs";

type ImgProps = ImageProps & {
  /** Darkening scrim so text on top stays readable (brief §3.5). */
  overlay?: boolean;
  /** Classes for the wrapper (size, aspect ratio). */
  frameClassName?: string;
  /** Scale-in reveal on scroll. Off for priority (above the fold) images. */
  reveal?: boolean;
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
  reveal,
  ...props
}: ImgProps) {
  const animate = reveal ?? !props.priority;
  return (
    <div
      className={cn("relative overflow-hidden bg-stone", frameClassName)}
      {...(animate ? motion.image : {})}
    >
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
