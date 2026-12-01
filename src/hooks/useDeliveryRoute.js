import { useMemo, useState } from "react";
import { buildNeighborhood, STORE, STORE_CORNER, storeToCorner } from "../helpers/neighborhood.js";

// El grafo del barrio se arma una sola vez para toda la app
const graph = buildNeighborhood();
const doorMeters = storeToCorner(graph);

/**
 * Ruta del domicilio:
 * 1. El cliente toca el mapa -> `point`.
 * 2. Se busca la esquina más cercana del grafo (nearestNode).
 * 3. Dijkstra desde la esquina donde sale la moto (Carrera 23) hasta esa esquina.
 * 4. Distancia total = puerta de la tienda -> Carrera 23 + ruta por calles + esquina -> casa.
 */
export function useDeliveryRoute() {
  const [point, setPoint] = useState(null);

  const route = useMemo(() => {
    if (!point) return null;
    const near = graph.nearestNode(point);
    const result = graph.shortestPath(STORE_CORNER, near.node.id);
    if (!result) return null;
    return {
      corner: near.node,
      path: result.path,
      coords: [[STORE.lat, STORE.lng], ...result.nodes.map((n) => [n.lat, n.lng]), [point.lat, point.lng]],
      distance: doorMeters + result.distance + near.distance,
      nodes: result.nodes,
      blocks: result.path.length - 1,
    };
  }, [point]);

  return { graph, store: STORE, point, setPoint, route };
}

export { graph as neighborhoodGraph };
