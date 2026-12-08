import type { SQLiteDatabase } from 'expo-sqlite';

// Categorías disponibles para un reporte ambiental
export const CATEGORIAS = ['Basura', 'Agua', 'Aire', 'Ruido', 'Otro'] as const;
export type Categoria = (typeof CATEGORIAS)[number];

export type Reporte = {
  id: number;
  titulo: string;
  categoria: Categoria;
  barrio: string;
  resuelto: number; // 0 = pendiente, 1 = resuelto (SQLite no tiene boolean)
  creado_en: string;
};

// Lo que escribe el usuario en el formulario
export type DatosReporte = {
  titulo: string;
  categoria: Categoria;
  barrio: string;
};

/** Devuelve un mensaje de error o null si todo está bien. */
export function validarReporte(d: DatosReporte): string | null {
  if (d.titulo.trim().length < 3) return 'El título debe tener al menos 3 caracteres.';
  if (!CATEGORIAS.includes(d.categoria)) return 'Elige una categoría.';
  if (d.barrio.trim().length < 3) return 'El barrio debe tener al menos 3 caracteres.';
  return null;
}

/** Inserta un reporte nuevo (consulta parametrizada: nunca concatenes texto en el SQL). */
export async function crearReporte(db: SQLiteDatabase, d: DatosReporte): Promise<void> {
  await db.runAsync(
    'INSERT INTO reportes (titulo, categoria, barrio, resuelto, creado_en) VALUES (?, ?, ?, 0, ?)',
    d.titulo.trim(),
    d.categoria,
    d.barrio.trim(),
    new Date().toISOString()
  );
}

/** Lista todos los reportes, los más recientes primero. */
export async function listarReportes(db: SQLiteDatabase): Promise<Reporte[]> {
  return db.getAllAsync<Reporte>('SELECT * FROM reportes ORDER BY id DESC');
}

/**
 * RETO SEMANA 7: filtra los reportes por categoría.
 * Usa una consulta parametrizada: el "?" se reemplaza por el valor de forma segura,
 * así que el texto nunca se concatena dentro del SQL.
 */
export async function listarReportesPorCategoria(
  db: SQLiteDatabase,
  categoria: Categoria
): Promise<Reporte[]> {
  return db.getAllAsync<Reporte>(
    'SELECT * FROM reportes WHERE categoria = ? ORDER BY id DESC',
    categoria
  );
}

/** Marca un reporte como resuelto o lo devuelve a pendiente. */
export async function cambiarResuelto(
  db: SQLiteDatabase,
  id: number,
  resuelto: boolean
): Promise<void> {
  await db.runAsync('UPDATE reportes SET resuelto = ? WHERE id = ?', resuelto ? 1 : 0, id);
}

/** Elimina un reporte. */
export async function eliminarReporte(db: SQLiteDatabase, id: number): Promise<void> {
  await db.runAsync('DELETE FROM reportes WHERE id = ?', id);
}
