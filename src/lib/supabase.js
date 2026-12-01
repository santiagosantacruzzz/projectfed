import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
// Acepta el nombre nuevo que muestra Supabase (publishable) y el anterior
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? import.meta.env.VITE_SUPABASE_KEY;

/**
 * Una sola instancia del cliente para toda la app.
 * Sin .env queda en null y la app abre en "modo vitrina": se puede ver
 * el catálogo y el diseño, pero login, pedidos y chat piden conexión.
 * Solo va la llave pública (anon/publishable): la seguridad la ponen las políticas RLS.
 */
export const supabase = url && key ? createClient(url, key) : null;
export const isConnected = supabase !== null;
