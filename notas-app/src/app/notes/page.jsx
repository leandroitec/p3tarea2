import Link from 'next/link'
import React from 'react'

export default function NotesPage() {
  // Datos de ejemplo (esto simula lo que luego traerías de una base de datos)
  const misNotas = [
    { id: 1, title: "Rutas en Next.js", description: "Aprendiendo el App Router" },
    { id: 2, title: "Tailwind CSS", description: "Estilos rápidos con clases de utilidad" },
    { id: 3, title: "Componentes", description: "Server vs Client components" },
  ]

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        
        {/* Encabezado de la sección */}
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left w-full">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Mis Notas
          </h1>
          
          {/* Botón para crear nueva nota (Requisito: Usar Link) */}
          <Link 
            href="/notes/create" 
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 text-white transition-colors hover:bg-indigo-700 md:w-auto font-medium"
          >
            + Nueva Nota
          </Link>
        </div>

        {/* Listado de Notas */}
        <div className="w-full mt-10 space-y-6">
          {misNotas.map((nota) => (
            <section 
              key={nota.id} 
              className="w-full p-6 rounded-lg flex flex-col bg-zinc-800 text-white justify-between shadow-lg hover:ring-2 hover:ring-indigo-500 transition-all"
            >
              <div>
                <h2 className="font-semibold text-xl mb-2">{nota.title}</h2>
                <p className="text-zinc-400 text-sm">{nota.description}</p>
              </div>
              
              {/* Link a la ruta dinámica */}
              <Link 
                href={`/notes/${nota.id}`} 
                className="self-end mt-4 text-sm text-indigo-400 hover:text-indigo-300 font-medium"
              >
                Leer más →
              </Link>
            </section>
          ))}
        </div>

      </main>
    </div>
  )
}