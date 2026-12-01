import Image from "next/image";

type Props = { src: string; width: number; height: number; alt: string; className?: string };

// 그림은 흰 배경 PNG라 다크 모드에서도 테두리 안에 흰 판으로 보이게 둔다
export default function Figure({ src, width, height, alt, className = "" }: Props) {
  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt={alt}
      sizes="(min-width: 896px) 800px, 100vw"
      className={`mx-auto mt-3 h-auto rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 ${className}`}
    />
  );
}
