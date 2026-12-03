import Image from "next/image";

type Avatar3DProps = {
  src: string;
  width: number;
  height: number;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/**
 * Avatar 3D low-poly do João.
 *
 * Hoje usa um render com fundo transparente (public/avatar/*.webp), recortado de
 * renders originais (setup acenando para o hero, pose frontal para o Sobre) por scripts/extract-avatar.ts.
 *
 * Para trocar por um modelo .glb/.gltf no futuro: coloque o arquivo em public/avatar/,
 * instale three + @react-three/fiber + @react-three/drei e troque o corpo deste componente
 * por um <Canvas> carregado com next/dynamic (ssr: false), mantendo este <Image> como
 * fallback enquanto o modelo carrega. Quem usa o componente não precisa mudar.
 */
export function Avatar3D({ src, width, height, alt, className = "", priority, sizes = "320px" }: Avatar3DProps) {
  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt={alt}
      priority={priority}
      sizes={sizes}
      className={`select-none drop-shadow-[0_30px_40px_rgb(0_0_0/0.55)] ${className}`}
      draggable={false}
    />
  );
}
