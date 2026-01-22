import { getNoticias } from '@/lib/db';
import { VideoNoticia } from '@/lib/definitions';

// Esto fuerza a que la página sea dinámica (siempre busca datos nuevos)
export const revalidate = 0;

export default async function Home() {
  const noticias: VideoNoticia[] = await getNoticias();

  return (
    <main className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            📰 Visor de Noticias AI
          </h1>
          <p className="text-gray-500 mt-2">Generadas automáticamente desde YouTube</p>
        </header>

        {noticias.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-lg shadow-sm border border-gray-100">
            <p className="text-xl text-gray-400">Esperando que el bot trabaje...</p>
          </div>
        ) : (
          <div className="grid gap-8">
            {noticias.map((noticia) => (
              <article 
                key={noticia.id} 
                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100"
              >
                {/* Cabecera Azul */}
                <div className="bg-slate-900 p-6">
                  <h2 className="text-2xl font-bold text-white leading-tight">
                    {noticia.titulo}
                  </h2>
                  <div className="flex justify-between items-center mt-4 text-slate-400 text-sm font-medium">
                    <span className="flex items-center gap-2">
                      📅 {new Date(noticia.fecha_proceso).toLocaleDateString()}
                    </span>
                    <a 
                      href={noticia.url_video} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
                    >
                      Ver Video Original 
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                    </a>
                  </div>
                </div>

                {/* Contenido HTML Inyectado */}
                <div 
                  className="p-8 prose prose-slate max-w-none prose-headings:font-bold prose-a:text-blue-600"
                  dangerouslySetInnerHTML={{ __html: noticia.contenido_noticia }}
                />
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}