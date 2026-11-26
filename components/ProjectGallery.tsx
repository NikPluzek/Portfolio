import Image from "next/image";
import type { ProjectImage } from "@/content/projects";

function GalleryImage({
  image,
  priority = false,
}: {
  image: ProjectImage;
  priority?: boolean;
}) {
  return (
    <a
      href={image.src}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block aspect-video overflow-hidden rounded-xl border border-white/10 bg-[#06222e]/60"
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 640px, 100vw"
        className="object-contain transition duration-500"
      />
    </a>
  );
}

export default function ProjectGallery({ images }: { images: ProjectImage[] }) {
  if (images.length === 0) return null;
  const [first, ...rest] = images;

  return (
    <section aria-label="Project images" className="space-y-4">
      <GalleryImage image={first} priority />
      {rest.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {rest.map((image) => (
            <GalleryImage key={image.src} image={image} />
          ))}
        </div>
      )}
    </section>
  );
}
