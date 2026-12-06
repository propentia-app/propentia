// Catálogo de TODO lo que se puede modificar en la ficha (estilo nuevo) desde el modo diseñador,
// y la función que aplica esos cambios sobre la página ya armada.
// Cada cambio se guarda como { tam, peso, it, st, may, alin, radio, esp, oculto, texto, c: { claro: {...}, oscuro: {...} } }.
// Lo que no se toca queda como lo trae el diseño.
(function () {
  "use strict";
  // t = tipo (decide qué controles se muestran): texto | boton | caja | img | icono | linea | punto
  function e(id, n, s, t, extra) { return Object.assign({ id: id, n: n, s: s, t: t }, extra || {}); }

  const DOC = [
    { g: "Encabezado", items: [
      e("hdr", "Franja del encabezado", ".f-brand-header", "caja"),
      e("hdrTit", "Título (primer renglón)", ".f-brand-title", "texto"),
      e("hdrTit2", "Título (segundo renglón)", ".f-brand-title .light", "texto"),
      e("hdrPara", "«Para: cliente»", ".f-brand-for", "texto"),
      e("hdrPor", "«Elaborado por»", ".f-brand-by", "texto"),
      e("hdrLogo", "Tu logo (encabezado)", ".f-brand-logo", "img"),
    ] },
  ];
  const PIE = [
    { g: "Pie de página", items: [
      e("pie", "Bloque del pie", ".fn-sello", "caja", { fijo: true }),
      e("pieLogo", "Tu logo (pie)", ".fn-sl-logo", "img"),
      e("pieLinea", "Línea separadora", ".fn-sl-sep", "linea", { fijo: true }),
      e("pieTxt", "«Hecho con»", ".fn-sl-txt", "texto", { fijo: true, sinTexto: true }),
      e("pieMarca", "Logotipo propentia", ".fn-sl-wd", "img", { fijo: true }),
    ] },
  ];

  const FICHA = [
    { g: "Proyecto", items: [
      e("nombre", "Nombre del desarrollo", ".fn-nombre", "texto"),
      e("rayas", "Rayas bajo el nombre", ".fn-rayas span", "linea"),
      e("ciudad", "Ciudad", ".fn-ciudad", "texto"),
      e("tipo", "Tipo y entrega", ".fn-tipo", "texto"),
    ] },
    { g: "Fotos", items: [
      e("foto", "Foto principal", ".fn-mos .fn-m0", "img"),
      e("fotos", "Las tres fotos de abajo", ".fn-mr > *", "img"),
    ] },
    { g: "Botones", items: [
      e("botones", "Todos los botones", ".fn-ctas .fn-btn", "boton"),
      e("botIco", "Íconos de los botones", ".fn-ctas .fn-ic", "icono"),
    ] },
    { g: "Franja destacada", items: [
      e("franja", "Franja destacada", ".fn-franja", "boton"),
      e("franjaPto", "Puntos de la franja", ".fn-franja .fn-dot", "punto"),
    ] },
    { g: "Modelos", items: [
      e("sep", "Línea entre modelos", ".fn-sep", "linea"),
      e("plano", "Plano", ".fn-pl", "caja"),
      e("mnom", "Nombre del modelo", ".fn-mnom", "texto"),
      e("specs", "Recámaras, baños y m²", ".fn-specs b", "texto"),
      e("specsIco", "Íconos de recámaras, baños y m²", ".fn-specs .fn-ic", "icono"),
      e("desde", "Etiqueta «Precio desde»", ".fn-precio .fn-etq", "texto", { def: "Precio desde" }),
      e("precio", "Precio", ".fn-pv", "texto"),
      e("precio2", "Precio en otra moneda", ".fn-precio .fn-sub", "texto"),
      e("show", "Botón showroom", ".fn-mi .fn-btn", "boton"),
      e("showIco", "Ícono del showroom", ".fn-mi .fn-btn .fn-ic", "icono"),
    ] },
    { g: "Precios por nivel", items: [
      e("tabla", "Marco de la tabla", ".fn-tabla", "caja"),
      e("th", "Encabezado de la tabla", ".fn-th", "boton"),
      e("thNivel", "Etiqueta «Nivel»", ".fn-th span:first-child", "texto", { def: "Nivel" }),
      e("thPrecio", "Etiqueta «Precio»", ".fn-th span:last-child", "texto", { def: "Precio" }),
      e("fila", "Filas", ".fn-tr", "caja"),
      e("nivel", "Nombre del nivel", ".fn-nv", "texto"),
      e("nivelPto", "Punto del nivel", ".fn-nv .fn-dot", "punto"),
      e("nivelMonto", "Precio del nivel", ".fn-npr b", "texto"),
      e("nivelMonto2", "Precio del nivel en otra moneda", ".fn-npr .fn-sub", "texto"),
    ] },
    { g: "Esquema de pago", items: [
      e("pagoEtq", "Etiqueta «Esquema de pago»", ".fn-pago .fn-etq", "texto", { def: "Esquema de pago" }),
      e("seg1", "Barra: primer tramo", ".fn-sg.s0", "boton"),
      e("segN", "Barra: demás tramos", ".fn-sg:not(.s0)", "boton"),
      e("concepto", "Concepto", ".fn-pago li b", "texto"),
      e("momento", "Momento y montos", ".fn-pago li .fn-sub", "texto"),
      e("contado", "Franja de pago de contado", ".fn-contado", "boton"),
    ] },
    { g: "Gastos aproximados", items: [
      e("gastos", "Marco de gastos", ".fn-gastos", "caja"),
      e("gastosEtq", "Etiqueta «Gastos aproximados»", ".fn-gastos .fn-etq", "texto", { def: "Gastos aproximados" }),
      e("gastoFila", "Líneas entre conceptos", ".fn-gr", "caja"),
      e("gastoCon", "Concepto del gasto", ".fn-gr span", "texto"),
      e("gastoMonto", "Monto del gasto", ".fn-gr b", "texto"),
      e("gastoNota", "Leyenda de gastos", ".fn-gn", "texto"),
    ] },
    { g: "Aviso legal", items: [
      e("legal", "Aviso legal", ".fn-legal", "texto", { fijo: true, sinTexto: true }),
    ] },
  ];

  const COMPARATIVO = [
    { g: "Cuadro comparativo", items: [
      e("cTit", "Título «Propiedades»", ".fn-cmp .fn-nombre", "texto", { def: "Propiedades" }),
      e("cRayas", "Rayas bajo el título", ".fn-cmp .fn-rayas span", "linea"),
      e("cCiudad", "Ciudades", ".fn-cmp .fn-ciudad", "texto"),
      e("cSub", "Texto de explicación", ".fn-cmp .fn-tipo", "texto", { def: "El modelo elegido de cada propiedad, con sus valores tal como se capturaron." }),
      e("cSep", "Línea entre propiedades", ".fn-cmp .fn-sep", "linea"),
      e("cFoto", "Fotos", ".fn-cr-foto", "img"),
      e("cNom", "Nombre del proyecto", ".fn-cr-nom", "texto"),
      e("cMod", "Modelo", ".fn-cr-mdl", "texto"),
      e("cCd", "Ciudad", ".fn-cr-cty", "texto"),
      e("cTipo", "Tipo y entrega", ".fn-cr-tip", "texto"),
      e("cSpecs", "Recámaras, baños y m²", ".fn-cr .fn-specs b", "texto"),
      e("cIco", "Íconos", ".fn-cr .fn-ic", "icono"),
      e("cDesde", "Etiqueta «Precio desde»", ".fn-cr .fn-precio .fn-etq", "texto", { def: "Precio desde" }),
      e("cPrecio", "Precio", ".fn-cr .fn-pv", "texto"),
      e("cPrecio2", "Precio en otra moneda", ".fn-cr .fn-precio .fn-sub", "texto"),
      e("cCaja", "Cuadros de datos", ".fn-mini > div", "caja"),
      e("cCajaEtq", "Etiquetas de los cuadros", ".fn-mini .fn-etq", "texto"),
      e("cCajaVal", "Valores de los cuadros", ".fn-mini b", "texto"),
      e("cLegal", "Aviso legal", ".fn-cmp .fn-legal", "texto", { fijo: true, sinTexto: true }),
    ] },
  ];

  const MAPA = [
    { g: "Mapa", items: [
      e("mTit", "Título del mapa", ".f-map-page .f-h1", "texto"),
      e("mPin", "Etiquetas de los pines", ".f-map-page .label", "boton"),
    ] },
  ];

  // Cada botón de la ficha también se puede cambiar por separado.
  function gruposFicha(ficha) {
    return FICHA.map(function (g) {
      if (g.g !== "Botones") return g;
      const propios = (ficha.botones || []).map(function (b, i) {
        return b.visible ? e("boton" + i, "Solo «" + (b.texto || "Botón") + "»", '.fn-ctas [data-b="' + i + '"]', "boton") : null;
      }).filter(Boolean);
      return { g: g.g, items: g.items.concat(propios) };
    });
  }
  function planos(grupos) { return grupos.reduce(function (a, g) { return a.concat(g.items); }, []); }

  function aplicar(page, cambios, grupos, tema) {
    if (!cambios) return page;
    planos(grupos).forEach(function (item) {
      const v = cambios[item.id];
      if (!v) return;
      const nodos = Array.prototype.slice.call(page.querySelectorAll(item.s));
      if (page.matches && page.matches(item.s)) nodos.push(page);
      nodos.forEach(function (el) { uno(el, item, v, (v.c && v.c[tema]) || {}); });
    });
    return page;
  }

  function uno(el, item, v, c) {
    function css(prop, val, nodo) { (nodo || el).style.setProperty(prop, val, "important"); }
    if (v.oculto && !item.fijo) { css("display", "none"); return; }
    if (v.texto && !item.sinTexto) {
      el.textContent = item.def && el.textContent.indexOf(item.def) !== -1 ? el.textContent.replace(item.def, v.texto) : v.texto;
    }
    if (v.tam) {
      const px = v.tam + "px";
      if (item.t === "img") { css("height", px); css("aspect-ratio", "auto"); css("max-height", "none"); if (el.classList.contains("f-brand-logo") || el.classList.contains("fn-sl-logo") || el.classList.contains("fn-sl-wd")) { css("width", "auto"); css("max-width", "none"); } }
      else if (item.t === "icono") { const s = el.querySelector("svg") || el; css("width", px, s); css("height", px, s); }
      else if (item.t === "linea") css(item.id === "pieLinea" ? "width" : "height", px);
      else if (item.t === "punto") { css("width", px); css("height", px); css("flex-basis", px); }
      else if (item.t !== "caja") css("font-size", px);
    }
    if (v.peso) { css("font-weight", String(v.peso)); Array.prototype.forEach.call(el.querySelectorAll("b, span"), function (n) { css("font-weight", String(v.peso), n); }); }
    if (v.it === true || v.it === false) css("font-style", v.it ? "italic" : "normal");
    if (v.st === true || v.st === false) css("text-decoration", v.st ? "line-through" : "none");
    if (v.may === true || v.may === false) css("text-transform", v.may ? "uppercase" : "none");
    if (v.alin) { css("text-align", v.alin); css("justify-content", v.alin === "left" ? "flex-start" : v.alin === "right" ? "flex-end" : "center"); }
    if (v.radio !== undefined && v.radio !== "") css("border-radius", v.radio + "px");
    if (v.esp !== undefined && v.esp !== "") css("margin-top", v.esp + "px");
    if (c.color) {
      if (item.t === "linea" || item.t === "punto") css("background", c.color);
      else { css("color", c.color); Array.prototype.forEach.call(el.querySelectorAll(".light"), function (n) { css("color", c.color, n); }); }
    }
    if (c.fondo) { css("background-color", c.fondo); css("background-image", "none"); }
    if (c.borde) {
      if (item.id === "fila" || item.id === "gastoFila") css("border-color", c.borde);
      else { css("border-style", "solid"); css("border-width", "1.5px"); css("border-color", c.borde); }
    }
  }

  window.Elementos = { DOC: DOC, PIE: PIE, COMPARATIVO: COMPARATIVO, MAPA: MAPA, gruposFicha: gruposFicha, planos: planos, aplicar: aplicar };
})();
