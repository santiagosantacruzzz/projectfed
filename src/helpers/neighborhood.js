import Graph from "../structures/Graph.js";
import streets from "./vallegrande-grafo.json" with { type: "json" };

/**
 * Plano REAL del barrio Valle Grande y alrededores (comuna 21, Cali) como grafo.
 *
 * Los datos salen de OpenStreetMap (© colaboradores de OpenStreetMap, licencia ODbL):
 * se tomaron las vías por donde puede pasar una moto (primarias, secundarias,
 * terciarias y residenciales; sin peatonales) en ~1 km alrededor de la tienda,
 * y se simplificaron a un grafo de ESQUINAS:
 *  - vértice = cruce de dos o más vías (o fin de una vía), con lat/lng y nombre;
 *  - arista  = tramo de calle entre dos esquinas; el peso son los metros reales
 *    medidos sobre la forma de la calle (suma de haversine entre sus puntos).
 * Se dejó solo la componente conexa más grande para que siempre haya ruta.
 *
 * La tienda queda en la Calle 82D #22-131, sobre el peatonal de la Calle 82D;
 * la moto sale por la Carrera 23 (vértice `STORE_CORNER`).
 */
export const STORE = {
  name: "Las 3 SSS",
  address: "Calle 82D #22-131",
  lat: 3.437228,
  lng: -76.470422,
};

export const STORE_CORNER = `n${streets.store}`;

export function buildNeighborhood() {
  const g = new Graph();
  streets.nodes.forEach(([lat, lng, name], i) =>
    g.addNode(`n${i}`, { lat, lng, label: name || "esquina sin nombre" })
  );
  streets.edges.forEach(([a, b, meters]) => g.addEdge(`n${a}`, `n${b}`, meters));
  return g;
}

// Tramo a pie desde la puerta de la tienda hasta la esquina de la Carrera 23
export function storeToCorner(graph) {
  const corner = graph.nodes.get(STORE_CORNER);
  const R = 6371000;
  const rad = (x) => (x * Math.PI) / 180;
  const dLat = rad(corner.lat - STORE.lat);
  const dLng = rad(corner.lng - STORE.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(STORE.lat)) * Math.cos(rad(corner.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
