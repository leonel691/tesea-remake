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
      className="pointer-events-none absolute inset-0 z-0 w-full overflow-hidden sm:inset-y-0 sm:right-0 sm:left-auto sm:w-[82%]"
    >
      <Image
        fill
        src={src}
        alt={alt}
        priority
        sizes="(max-width: 639px) 100vw, 82vw"
        className="object-cover object-[62%_center] sm:object-right"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,10,20,0.94)_0%,rgba(7,10,20,0.88)_35%,rgba(7,10,20,0.72)_68%,rgba(7,10,20,0.5)_100%)] sm:bg-gradient-to-r sm:from-[var(--papo-background)] sm:via-[var(--papo-background)]/85 sm:to-transparent" />
    </div>
  );
}
