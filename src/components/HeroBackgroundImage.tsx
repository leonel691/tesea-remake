import Image from "next/image";

type HeroBackgroundImageProps = {
  src: string;
  alt: string;
};

export default function HeroBackgroundImage({
  src,
  alt,
}: HeroBackgroundImageProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 z-0 w-full overflow-hidden sm:w-[82%]"
    >
      <Image
        fill
        src={src}
        alt={alt}
        priority
        sizes="(max-width: 640px) 100vw, 82vw"
        className="object-cover object-right"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#070a14] via-[#070a14]/85 to-transparent" />
    </div>
  );
}
