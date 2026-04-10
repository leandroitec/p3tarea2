import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="flex flex-col items-center justify-center flex-1 bg-zinc-50 dark:bg-black p-10 text-center">
      <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-4">Sobre el Proyecto</h1>
      <p className="max-w-md text-zinc-600 dark:text-zinc-400 mb-8">
        Esta aplicación es parte de la cursada de Programación. Estamos explorando el App Router de Next.js.
      </p>
      <Link href="/" className="text-indigo-500 hover:text-indigo-600 font-medium">
        ← Volver al Home
      </Link>
    </div>
  );
}