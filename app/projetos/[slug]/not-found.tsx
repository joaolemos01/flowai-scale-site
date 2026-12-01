import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main id="conteudo" className="mx-auto flex min-h-[70vh] w-full max-w-[1200px] flex-col justify-center px-5 pt-28 md:px-8">
      <h1 className="font-display text-4xl">Projeto não encontrado</h1>
      <p className="mt-4 max-w-md text-muted">Esse endereço não corresponde a nenhum projeto publicado.</p>
      <Link href="/#cases" className="mt-8 w-fit text-accent underline-offset-4 hover:underline">
        Ver todos os cases
      </Link>
    </main>
  );
}
