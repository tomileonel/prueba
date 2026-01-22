import { Pool } from 'pg';
import { VideoNoticia } from './definitions';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // Necesario para Neon/Supabase en producción
  },
});

export async function getNoticias(): Promise<VideoNoticia[]> {
  try {
    const client = await pool.connect();
    // Le decimos a TypeScript que el resultado de la query será un array de VideoNoticia
    const result = await client.query<VideoNoticia>(
      'SELECT * FROM noticias_youtube ORDER BY fecha_proceso DESC'
    );
    client.release();
    return result.rows;
  } catch (error) {
    console.error('Error conectando a la base de datos:', error);
    return [];
  }
}