export default function NoteDetailPage({ params }) {
  const { id } = params;

  return (
    <div className="flex flex-col items-center justify-center flex-1 bg-zinc-50 dark:bg-black p-10">
      <span className="px-3 py-1 text-xs font-mono text-indigo-500 bg-indigo-500/10 rounded-full mb-4">
        ID de Nota: {id}
      </span>
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Visualizando Nota</h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        Estás viendo el contenido dinámico para el parámetro: <strong>{id}</strong>
      </p>
    </div>
  );
}