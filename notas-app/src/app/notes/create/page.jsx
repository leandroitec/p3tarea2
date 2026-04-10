export default function CreateNotePage() {
  return (
    <div className="flex flex-col items-center justify-center flex-1 bg-zinc-50 dark:bg-black p-10">
      <div className="w-full max-w-md bg-black dark:bg-zinc-900 p-8 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800">
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white mb-6">Nueva Nota</h2>
        <p className="text-zinc-500 mb-4 black">Formulario para agregar contenido a la sección de notas.</p>
        <div className="h-32 w-full bg-zinc-100 dark:bg-zinc-800 rounded-lg border-2 border-dashed border-zinc-300 dark:border-zinc-700" />
      </div>
    </div>
  );
}
