# Tienda y Quesera Las 3 SSS

Plataforma web de pedidos para la Tienda y Quesera Las 3 SSS (Valle Grande, Cali): catálogo con buscador, carrito, domicilios con ruta en el mapa, chat en tiempo real con la tienda y trastienda para el administrador.

**Proyecto final — Estructuras de Datos y Algoritmos 2 · Universidad Autónoma de Occidente**

## Integrantes

| Nombre | Código | Correo |
|---|---|---|
| Santiago Santacruz Samboni | 2240524 | santiago.santacruz@uao.edu.co |

## Enlaces

| | |
|---|---|
| Propuesta gráfica (Figma) | https://www.figma.com/design/w6RdwGIREdHihAMNO7jhUh/lasssspryt?node-id=0-1 |
| Aplicación desplegada (Netlify) | https://projectfed-kqi6.netlify.app |
| Backend | Supabase (base de datos, autenticación y tiempo real; no hay servidor propio) |
| Documento final | [docs/Documento_Final.md](docs/Documento_Final.md) |

## Estructuras de datos

| Estructura | Uso en la app | Archivo |
|---|---|---|
| Lista doblemente enlazada | Carrito (tirilla) | `src/structures/DoublyLinkedList.js` |
| Cola | Riel de comandas del administrador (FIFO) | `src/structures/Queue.js` |
| Pila (extra) | Deshacer en el carrito | `src/structures/Stack.js` |
| Trie | Buscador con autocompletado | `src/structures/Trie.js` |
| Heap (max / min) | Lo más pedido, por agotarse, Dijkstra | `src/structures/Heap.js` |
| Grafo ponderado | Calles reales de Valle Grande (OpenStreetMap) y ruta del domicilio (Dijkstra, BFS) | `src/structures/Graph.js` |

La explicación de cada una y por qué se escogió está en el [documento final](docs/Documento_Final.md#3-estructuras-de-datos).

## Tecnologías

React 19 · Vite · React Router · Sass (CSS Modules) · Leaflet + OpenStreetMap · Supabase (PostgreSQL, Auth, Realtime, RLS) · Netlify

## Ejecutar en local

```bash
npm install
cp .env.example .env     # pegar URL y llave pública de Supabase
npm run dev
npm test                 # pruebas de las estructuras de datos
```

Base de datos: ejecutar `supabase/schema.sql` y luego `supabase/seed.sql` en el SQL Editor de Supabase. Para volverse administrador, ver la consulta al final de `seed.sql`.

## Despliegue en Netlify

1. *Add new site → Import from Git* y escoger este repositorio (rama `main`).
2. Build command `npm run build`, publish directory `dist` (ya están en `netlify.toml`).
3. En *Site configuration → Environment variables* agregar `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY`.
4. En Supabase, *Authentication → URL Configuration*, poner la URL de Netlify como *Site URL*.

## Ramas

Cada módulo se trabajó en su rama y se mezcló en `main`:

| Rama | Contenido |
|---|---|
| `feature/estructuras` | Estructuras de datos y pruebas |
| `feature/base-datos` | Esquema, transacciones, RLS y semilla de Supabase |
| `feature/auth-rutas` | Contextos, hooks, login/registro y rutas públicas, de usuario y de admin |
| `feature/tienda` | Mostrador, tirilla, checkout con mapa, mis pedidos y chat |
| `feature/trastienda` | Panel del administrador |
| `docs/entrega` | Documento final y README |
| `fix/checkout-nota` | Etiqueta de la nota opcional del pedido |
| `feature/identidad-visual` | Paleta, tipografías y logo de la Tienda y Quesera Las 3 SSS |
| `fix/llave-publishable` | Variable de la llave publishable de Supabase |
| `feature/mapa-real` | Grafo con las calles reales de Valle Grande y la tienda en Calle 82D #22-131 |
| `docs/enlace-figma` | Enlace de la propuesta gráfica en el README |
| `fix/revision-final` | Revisión: cola con dequeue real, permisos por columna en Supabase y documento |
