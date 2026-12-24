import Image from "next/image";
import {
  placeholderPhotos,
  type PlaceholderPhotoId,
} from "@/lib/placeholders";

type PlaceholderFigureProps = {
  photo?: PlaceholderPhotoId;
  alt?: string;
  caption?: string;
  priority?: boolean;
};

export function PlaceholderFigure({
  photo = "fatBoy",
  alt,
  caption,
  priority = false,
}: PlaceholderFigureProps) {
  const image = placeholderPhotos[photo];

  return (
    <figure className="placeholder-figure">
      {/* TODO: Replace with real shop photography, target size: 1600x1066 */}
      <Image
        src={image.src}
        alt={alt ?? image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
      />
      <figcaption>
        {caption ?? image.credit}{" "}
        <a href={image.source} rel="noreferrer">
          Source
        </a>
      </figcaption>
    </figure>
  );
}
