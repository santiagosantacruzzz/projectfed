-- Ajustes de seguridad (ejecutar una vez en el SQL Editor si ya corriste schema.sql antes del 1 de dic)
-- 1. Un cliente solo puede marcar mensajes como leídos, no cambiarles el texto
revoke update on public.mensajes from authenticated;
grant update (leido) on public.mensajes to authenticated;

-- 2. Del perfil solo se editan nombre, negocio y celular (el rol lo cambia el admin por SQL)
revoke update on public.profiles from authenticated;
grant update (nombre, negocio, telefono) on public.profiles to authenticated;

-- 3. Los visitantes sin sesión pueden evaluar la política del catálogo
grant execute on function public.es_admin to anon;
