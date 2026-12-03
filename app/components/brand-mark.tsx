import Image from "next/image";

type BrandMarkProps = {
  size: number;
  className?: string;
};

/** The official logo, cut out from public/bisotech.jpeg. Decorative. */
export default function BrandMark({ size, className }: BrandMarkProps) {
  return (
    <Image
      src="/bisotech-mark.webp"
      alt=""
      width={size}
      height={size}
      className={className}
      loading="eager"
    />
  );
}
