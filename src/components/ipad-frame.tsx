import Image from "next/image";

type IpadFrameProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
};

export function IpadFrame({
  src,
  alt,
  priority = false,
  className = "",
  sizes = "(min-width: 1024px) 540px, 88vw",
}: IpadFrameProps) {
  return (
    <div
      className={`relative aspect-[2300/3000] w-full drop-shadow-[0_28px_50px_rgba(78,72,55,0.14)] ${className}`}
    >
      <div
        className="absolute overflow-hidden"
        style={{
          left: "5.0869565217%",
          top: "4.1%",
          width: "89.7391304348%",
          height: "91.7333333333%",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          quality={90}
          sizes={sizes}
          className="object-cover"
        />
      </div>
      <Image
        src="/features/ipad-bezel.png"
        alt=""
        fill
        priority={priority}
        sizes={sizes}
        className="pointer-events-none object-fill"
      />
    </div>
  );
}
