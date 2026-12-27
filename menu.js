// Dos ayudas: sin este archivo, la página funciona igual.

// En el menú de la portada, las flechas eligen como en el arranque. En los extremos, la página baja o sube normal.
const opciones = [...document.querySelectorAll(".menu a")];
document.querySelector(".menu").addEventListener("keydown", (e) => {
  const paso = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  const otra = paso && opciones[opciones.indexOf(document.activeElement) + paso];
  if (!otra) return;
  e.preventDefault();
  otra.focus();
});

// En la barra queda marcado el proyecto que se está leyendo.
const pestanas = new Map([...document.querySelectorAll('.barra a[href^="#"]')].map((a) => [a.hash.slice(1), a]));
const alaVista = new Set();
const vigia = new IntersectionObserver((cambios) => {
  for (const c of cambios) alaVista[c.isIntersecting ? "add" : "delete"](c.target.id);
  const actual = [...pestanas.keys()].find((id) => alaVista.has(id));
  for (const [id, a] of pestanas) id === actual ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
}, { rootMargin: "-35% 0px -60% 0px" });
for (const s of document.querySelectorAll(".proyecto")) vigia.observe(s);
