import { Logo } from "@/components/brand/Logo";
import { Mark } from "@/components/brand/Mark";

export default function Home() {
  return (
    <main id="conteudo" className="p-10 space-y-10">
      <Logo />
      <Mark className="w-[520px]" />
    </main>
  );
}
