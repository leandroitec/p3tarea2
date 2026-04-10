import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
  title: "Mi Proyecto Next.js",
  description: "App de notas y rutas",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-zinc-50 dark:bg-black">
        
        <nav className="relative bg-gray-800/50 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10">
          <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
            <div className="relative flex h-16 items-center justify-between">
              <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                <div className="flex shrink-0 items-center">
                  <Link href="/">
                    <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt="Logo" className="h-8 w-auto" />
                  </Link>
                </div>
                <div className="hidden sm:ml-6 sm:block">
                  <div className="flex space-x-4">
                    <Link href="/" className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white">Home</Link>
                    <Link href="/notes" className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white">Notas</Link>
                    <Link href="/about" className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white">About</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <main className="flex-1 flex flex-col">
          {children}
        </main>

        <footer className="w-full py-12 px-16 bg-white dark:bg-black border-t border-zinc-200 dark:border-zinc-800">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row justify-between items-start gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="text-xl font-semibold text-black dark:text-zinc-50">Proyecto Next.js</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Entrega de configuración de rutas y layouts.</p>
              <p className="text-xs text-zinc-500">© 2026 - Programación III</p>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <p className="font-medium text-black dark:text-zinc-50">Navegación</p>
              <Link href="/" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-500">Inicio</Link>
              <Link href="/notes" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-500">Mis Notas</Link>
              <Link href="/about" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-500">Sobre el proyecto</Link>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}