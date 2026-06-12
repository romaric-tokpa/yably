/* BEMITIAN — symbole V2 « Niveaux serré » · générateur de variantes pour la mini-charte */
(function () {
  const C = {
    orange: "#E2541A",
    anthracite: "#1C2025",
    steel: "#6C737B",
    steel2: "#9AA0A6",
    white: "#FFFFFF",
    paper: "#FBFAF6",
  };

  // coords symbole (serré)
  const P = { p1: "12,79 24,70 80,70 68,79", p2: "26,55 38,46 94,46 82,55", p3: "40,31 52,22 108,22 96,31" };
  // coords version en pavé (décalées +6/+6 dans un 120x108)
  const B = { p1: "18,85 30,76 86,76 74,85", p2: "32,61 44,52 100,52 88,61", p3: "46,37 58,28 114,28 102,37" };

  function poly(pts, fill) { return `<polygon points="${pts}" fill="${fill}"></polygon>`; }

  function sym(variant, w) {
    let vb = "0 0 108 96", inner = "", tile = "";
    const fset = (a, b, c) => poly(P.p1, a) + poly(P.p2, b) + poly(P.p3, c);
    switch (variant) {
      case "color":  inner = fset(C.anthracite, C.steel, C.orange); break;
      case "rev":    inner = fset(C.white, C.steel2, C.orange); break;   // sur fond foncé
      case "monok":  inner = fset(C.anthracite, C.anthracite, C.anthracite); break;
      case "monow":  inner = fset(C.white, C.white, C.white); break;
      case "block":
        vb = "0 0 120 108";
        tile = `<rect x="0" y="0" width="120" height="108" fill="${C.anthracite}"></rect>`;
        inner = poly(B.p1, C.white) + poly(B.p2, C.white) + poly(B.p3, C.orange); break;
      case "negative":
        vb = "0 0 120 108";
        tile = `<rect x="0" y="0" width="120" height="108" fill="${C.orange}"></rect>`;
        inner = poly(B.p1, C.paper) + poly(B.p2, C.paper) + poly(B.p3, C.anthracite); break;
      default: inner = fset(C.anthracite, C.steel, C.orange);
    }
    return `<svg viewBox="${vb}" width="${w}" style="display:block;height:auto">${tile}${inner}</svg>`;
  }

  window.bemSym = sym;
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-sym]").forEach(function (el) {
      el.innerHTML = sym(el.getAttribute("data-sym"), el.getAttribute("data-w") || 100);
    });
  });
})();
