import { test } from "node:test";
import assert from "node:assert/strict";
import { DoublyLinkedList, Stack, Queue, Trie, Heap, haversine } from "../src/structures/index.js";
import { buildNeighborhood, STORE_CORNER } from "../src/helpers/neighborhood.js";
import { deliveryFee } from "../src/helpers/delivery.js";

test("lista doble: append, remove del medio, insertAt y recorrido inverso", () => {
  const l = DoublyLinkedList.from([{ id: 1 }, { id: 2 }, { id: 3 }]);
  assert.equal(l.remove(2).id, 2);
  assert.deepEqual(l.toArray().map((x) => x.id), [1, 3]);
  l.insertAt(1, { id: 2 });
  assert.deepEqual(l.toArray().map((x) => x.id), [1, 2, 3]);
  assert.deepEqual(l.toArrayReverse().map((x) => x.id), [3, 2, 1]);
  l.remove(1);
  l.remove(3);
  assert.equal(l.head, l.tail);
  assert.equal(l.positionOf(2), 0);
});

test("pila: LIFO y límite", () => {
  const s = new Stack(3);
  [1, 2, 3, 4].forEach((x) => s.push(x));
  assert.equal(s.size, 3);
  assert.deepEqual(s.toArray(), [4, 3, 2]);
  assert.equal(s.pop(), 4);
});

test("cola: FIFO y removeById", () => {
  const q = Queue.from([{ id: "a" }, { id: "b" }, { id: "c" }]);
  q.removeById("c");
  q.enqueue({ id: "d" });
  assert.equal(q.dequeue().id, "a");
  assert.deepEqual(q.toArray().map((x) => x.id), ["b", "d"]);
});

test("trie: prefijos por palabra e intersección", () => {
  const t = new Trie();
  t.insert("Queso costeño", 1);
  t.insert("Queso doble crema", 2);
  t.insert("Costilla de cerdo", 3);
  assert.deepEqual([...t.searchIds("cos")].sort(), [1, 3]);
  assert.deepEqual([...t.searchIds("queso cos")], [1]);
  assert.ok(t.search("costeno"));
  t.remove("Queso costeño", 1);
  assert.deepEqual([...t.searchIds("queso")], [2]);
  assert.equal(t.searchIds(""), null);
});

test("heap: max top K y min heap", () => {
  const h = Heap.max((p) => p.v, [{ v: 3 }, { v: 9 }, { v: 1 }, { v: 7 }]);
  assert.deepEqual(h.topK(2).map((p) => p.v), [9, 7]);
  assert.equal(h.size(), 4);
  const m = Heap.min();
  [5, 2, 8, 1].forEach((x) => m.push(x));
  assert.deepEqual([m.pop(), m.pop(), m.pop(), m.pop()], [1, 2, 5, 8]);
});

test("grafo real: Dijkstra desde la tienda llega por las calles", () => {
  const g = buildNeighborhood();
  assert.ok(g.nodes.size > 500, "esquinas reales de Valle Grande");
  assert.equal(g.nodes.get(STORE_CORNER).label, "Carrera 23");
  const destino = [...g.nodes.values()].find((n) => n.label === "Carrera 22 con Calle 85");
  const r = g.shortestPath(STORE_CORNER, destino.id);
  assert.ok(r, "hay ruta");
  assert.equal(r.path[0], STORE_CORNER);
  assert.equal(r.path.at(-1), destino.id);
  // por calles nunca es más corto que la línea recta
  assert.ok(r.distance >= haversine(g.nodes.get(STORE_CORNER), destino));
  // todas las esquinas son alcanzables (componente conexa)
  assert.equal(g.bfsHops(STORE_CORNER).size, g.nodes.size);
});

test("tarifa de domicilio", () => {
  assert.equal(deliveryFee(240, 20000), 3000);
  assert.equal(deliveryFee(600, 20000), 5000);
  assert.equal(deliveryFee(600, 60000), 0);
});
