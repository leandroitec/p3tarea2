import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left mt-10">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Bienvenido a mi App de Notas
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            He configurado un sistema de navegación completo con rutas dinámicas para ID de notas y una barra lateral persistente.
          </p>
        </div>

        <section className="w-full h-48 my-8 p-6 rounded-lg flex flex-col bg-zinc-800 text-white justify-between">
           <p className="text-lg font-medium italic">"El código es como el humor. Cuando tienes que explicarlo, es malo."</p>
           <Link href="/notes" className="text-sm text-blue-400 hover:underline self-end">Empezar a leer →</Link>
        </section>

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <Link
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-10 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
            href="/notes"
          >
            Ver Notas
          </Link>
          <Link
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-10 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]"
            href="/about"
          >
            Acerca de
          </Link>
        </div>
      </main>
    </div>
  );
}