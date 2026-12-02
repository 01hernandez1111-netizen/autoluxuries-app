// Club AutoLuxuries: precios de socio y de clientes de siempre.
// Lo usan la app de Citas y AL Cotizador para que las dos cobren igual.

export const CLUB = {
  nombre: "Club AutoLuxuries",
  cuota: 99,          // al año, por vehículo
  cuota2: 69,         // segundo vehículo de la misma casa
  menos: 35,          // $ menos en Full, Interior y Exterior
  pctExtras: 15,      // % menos en extras
  desde: "2026-12-01",   // día de los precios nuevos
  gracia: "2027-03-01"   // hasta este día, los clientes de siempre pagan su precio de antes
};

// precio de socio fijo para los extras más comunes; los demás, 15% menos
const EXTRAS_SOCIO = { "x-pet": 39, "x-petstain": 72, "x-shampoo": 25, "x-shampoo-all": 99 };

// precios antes del 1 de diciembre de 2026 (para los clientes de siempre)
export const PRECIOS_ANTES = {
  "full-car": 235, "full-suv": 285, "full-truck": 320,
  "int-car": 135, "int-suv": 165, "int-truck": 165,
  "ext-car": 95, "ext-suv": 125, "ext-truck": 145,
  "x-pet": 35, "x-petstain": 70, "x-shampoo": 15
};

// precio de socio de un servicio (clave del sitio web); null si el Club no le aplica
export function precioSocio(key, precio) {
  const k = String(key || ""), p = Number(precio) || 0;
  if (!p) return null;
  if (/^(full|int|ext)-/.test(k)) return Math.max(0, p - CLUB.menos);
  if (EXTRAS_SOCIO[k] != null) return Math.min(p, EXTRAS_SOCIO[k]);
  if (/^x-/.test(k)) return Math.round(p * (100 - CLUB.pctExtras) / 100);
  return null;
}

// el precio que le toca a un cliente: el más bajo entre normal, socio (si es socio) y su precio de antes (si es cliente de siempre)
// ctx = { socio: bool, deSiempre: bool, hoy: "AAAA-MM-DD" }
export function precioCliente(key, precio, ctx) {
  const normal = Number(precio) || 0;
  let best = { precio: normal, tipo: "normal", normal };
  if (!normal) return best;
  if (ctx && ctx.socio) { const s = precioSocio(key, normal); if (s != null && s < best.precio) best = { precio: s, tipo: "socio", normal }; }
  if (ctx && ctx.deSiempre && (ctx.hoy || "") < CLUB.gracia) { const a = PRECIOS_ANTES[key]; if (a != null && a < best.precio) best = { precio: a, tipo: "siempre", normal }; }
  return best;
}
