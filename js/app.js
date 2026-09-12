/*
  Monacua Ice — calculadora de pedido.
  Reimplementación en JavaScript vanilla de la lógica que en el mockup original
  vivía dentro de un <script type="text/x-dc"> y se re-renderizaba con React.
  Aquí el mismo estado y las mismas fórmulas se aplican de forma imperativa
  sobre el DOM, sin dependencias externas.
*/
(() => {
  'use strict';

  /* ---------------------------------------------------------------------
   * Datos de referencia (presentaciones, tarifas, catálogo)
   * ------------------------------------------------------------------- */
  const FORMATS = {
    bag1: { w: 1, p: 2500, label: 'Bolsa de 1 kg' },
    bag25: { w: 2.5, p: 5000, label: 'Bolsa de 2,5 kg' },
    bag4: { w: 4, p: 7000, label: 'Bolsa de 4 kg' },
    bulk10: { w: 10, p: 18000, label: 'Bulto de 10 kg' },
    paca25: { w: 12.5, p: 22000, label: 'Paca de 5 bolsas de 2,5 kg' },
    paca10: { w: 10, p: 22000, label: 'Paca de 10 bolsas de 1 kg' },
    block15: { w: 15, p: 15000, label: 'Bloque cuarto de 15 kg' },
    bulk30: { w: 30, p: 45000, label: 'Bulto de 30 kg' },
    block30: { w: 30, p: 28000, label: 'Bloque medio de 30 kg' },
    block60: { w: 60, p: 50000, label: 'Bloque completo de 60 kg' },
  };

  const CATEGORIES = {
    auto: ['block60', 'bulk30', 'block30', 'block15', 'paca25', 'bulk10', 'paca10', 'bag4', 'bag25', 'bag1'],
    bags: ['paca25', 'paca10', 'bag4', 'bag25', 'bag1'],
    bultos: ['bulk30', 'bulk10'],
    bloques: ['block60', 'block30', 'block15'],
  };

  const SETTING_RATE = {
    event: 0.5, birthday: 0.42, wedding: 0.55, hotel: 0.4, restaurant: 0.38,
    bar: 0.52, club: 0.58, company: 0.4, cafe: 0.3, camping: 0.34, fishing: 0.6, other: 0.36,
  };
  const BEVERAGE_RATE = { sodas: 0.9, beer: 1.1, spirits: 1.15, cocktails: 1.2, mixed: 1 };
  const LOCATION_RATE = { interior: 0, exterior: 0.1, sun: 0.2 };
  const YESNO_RATE = { yes: 1, no: 0 };

  const USE_CASES = ['Cafeterías', 'Hospitales', 'Pesqueras', 'Camping', 'Empresas', 'Hoteles', 'Restaurantes', 'Bares', 'Discotecas'];

  const cop = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
  const kg = (n) => (Math.round(n * 10) / 10).toString().replace('.', ',') + ' kg';

  /** Combinación más barata de presentaciones que cubre al menos totalKg.
   *
   *  No se puede repartir "de mayor a menor tamaño": en el catálogo el precio
   *  por kilo no crece con el tamaño (el bulto de 30 kg sale a $1.500/kg y el
   *  bloque medio de 30 kg a $933/kg), así que ir por el empaque más grande
   *  primero elige el más caro. Esto resuelve el mínimo real con programación
   *  dinámica sobre medios kilos —todos los pesos del catálogo son múltiplos
   *  de 0,5 kg— permitiendo que la última presentación se pase de la cantidad
   *  recomendada cuando eso sale más barato que completar con formatos chicos.
   *
   *  Devuelve un objeto { claveDeFormato: cantidad }.
   */
  function cheapestPack(totalKg, keys) {
    if (!(totalKg > 0) || !keys.length) return {};

    const STEP = 2; // unidades de medio kilo
    const target = Math.round(totalKg * STEP);
    const cost = new Array(target + 1).fill(Infinity);
    const chosen = new Array(target + 1).fill(null);
    cost[0] = 0;

    for (let i = 1; i <= target; i++) {
      for (const key of keys) {
        const units = Math.round(FORMATS[key].w * STEP);
        const candidate = cost[Math.max(0, i - units)] + FORMATS[key].p;
        if (candidate < cost[i]) {
          cost[i] = candidate;
          chosen[i] = key;
        }
      }
    }

    const pack = {};
    let i = target;
    while (i > 0 && chosen[i]) {
      const key = chosen[i];
      pack[key] = (pack[key] || 0) + 1;
      i = Math.max(0, i - Math.round(FORMATS[key].w * STEP));
    }
    return pack;
  }

  /** Convierte { clave: cantidad } en líneas ordenadas de mayor a menor peso. */
  function packToLines(pack, keepZeros) {
    return Object.keys(pack)
      .filter((key) => pack[key] > 0 || keepZeros)
      .map((key) => ({
        key,
        label: FORMATS[key].label,
        price: FORMATS[key].p,
        w: FORMATS[key].w,
        qty: pack[key],
      }))
      .sort((a, b) => b.w - a.w);
  }

  /* ---------------------------------------------------------------------
   * Estado
   * ------------------------------------------------------------------- */
  const state = {
    /* La calculadora arranca en cero: la estimación solo aparece cuando
       el cliente indica cuántas personas son. */
    people: 0,
    hours: 5,
    setting: 'event',
    beverages: 'mixed',
    location: 'exterior',
    bottles: 'yes',
    glasses: 'yes',
    pkgCategory: 'auto',

    /* El paquete es explícito: { clave: cantidad }. Se regenera cuando cambia
       la cantidad recomendada o la presentación, y a partir de ahí manda el
       cliente: el +/- toca solo esa línea y nunca reacomoda las demás. */
    pkg: {},
    pkgFor: { totalKg: null, category: null },
    pkgEdited: false,
  };

  /* ---------------------------------------------------------------------
   * Referencias del DOM
   * ------------------------------------------------------------------- */
  const form = document.getElementById('calculator-form');
  const peopleInput = document.getElementById('cal-personas');
  const peopleLabel = document.getElementById('people-label');
  const hoursInput = document.getElementById('cal-horas');
  const hoursLabel = document.getElementById('hours-label');

  const estimateKgEl = document.getElementById('estimate-kg');
  const bdService = document.getElementById('bd-service');
  const bdBottles = document.getElementById('bd-bottles');
  const bdGlasses = document.getElementById('bd-glasses');
  const bdClimate = document.getElementById('bd-climate');
  const bdSafety = document.getElementById('bd-safety');

  const packageLinesEl = document.getElementById('package-lines');
  const packageEmptyEl = document.getElementById('package-empty');
  const packageCoverageEl = document.getElementById('package-coverage');
  const packageTotalEl = document.getElementById('package-total');
  const packageUnitEl = document.getElementById('package-unit');
  const packageSavingsEl = document.getElementById('package-savings');
  const packageNoticeEl = document.getElementById('package-notice');
  const packageResetEl = document.getElementById('package-reset');
  const whatsappQuoteBtn = document.getElementById('whatsapp-quote-btn');
  const copyLinkBtn = document.getElementById('copy-link-btn');

  /* ---------------------------------------------------------------------
   * Render
   * ------------------------------------------------------------------- */
  function render() {
    const { people, hours, setting, beverages, location, bottles, glasses, pkgCategory } = state;

    const rate = SETTING_RATE[setting];
    const bev = BEVERAGE_RATE[beverages];
    const climateRate = LOCATION_RATE[location];
    const hoursFactor = 1 + Math.max(0, hours - 4) * 0.12;

    const service = people * rate * bev * hoursFactor;
    const bottlesKg = YESNO_RATE[bottles] ? people * 0.18 : 0;
    const glassesKg = YESNO_RATE[glasses] ? people * 0.22 : 0;
    const base = service + bottlesKg + glassesKg;
    const climate = base * climateRate;
    const safety = (base + climate) * 0.15;
    const raw = base + climate + safety;
    /* Sin personas no hay estimación: el contador se queda en 0 en vez de
       mostrar una cantidad mínima que el cliente no pidió. */
    const totalKg = raw > 0 ? Math.max(1, Math.ceil(raw / 2.5) * 2.5) : 0;

    /* El paquete se rehace solo cuando cambia la recomendación o la
       presentación. Si el cliente lo había editado, se le avisa. */
    const kgChanged = state.pkgFor.totalKg !== totalKg;
    const categoryChanged = state.pkgFor.category !== pkgCategory;
    let rebuilt = false;
    if (kgChanged || categoryChanged) {
      /* Solo se avisa cuando la recomendación cambió por debajo: si el cliente
         hizo clic en otra presentación, ya sabe por qué se rehizo el paquete. */
      rebuilt = state.pkgEdited && kgChanged;
      state.pkg = cheapestPack(totalKg, CATEGORIES[pkgCategory]);
      state.pkgFor = { totalKg: totalKg, category: pkgCategory };
      state.pkgEdited = false;
    }

    const pkgLines = packToLines(state.pkg, state.pkgEdited);
    const coveredKg = pkgLines.reduce((sum, l) => sum + l.qty * l.w, 0);
    const totalPrice = pkgLines.reduce((sum, l) => sum + l.qty * l.price, 0);
    const settingLabel = form.querySelector('[data-chip-group="setting"] [aria-pressed="true"]').textContent.trim().replace(/^\S+\s/, '');

    /* — Estimado — */
    estimateKgEl.textContent = kg(totalKg).replace(' kg', '');
    bdService.textContent = kg(service);
    bdBottles.textContent = kg(bottlesKg);
    bdGlasses.textContent = kg(glassesKg);
    bdClimate.textContent = kg(climate);
    bdSafety.textContent = kg(safety);

    /* — Líneas del paquete: etiqueta, precio unitario, +/- y subtotal — */
    packageLinesEl.innerHTML = '';
    pkgLines.forEach((line) => {
      const row = document.createElement('div');
      row.className = 'package-card__line' + (line.qty === 0 ? ' package-card__line--empty' : '');
      row.innerHTML =
        '<strong class="package-card__line-label"></strong>' +
        '<div class="package-card__line-controls">' +
          '<button type="button" class="stepper-btn" data-action="dec" aria-label="Quitar uno">−</button>' +
          '<span class="package-card__line-qty"></span>' +
          '<button type="button" class="stepper-btn" data-action="inc" aria-label="Agregar uno">+</button>' +
        '</div>' +
        '<span class="package-card__line-unit"></span>' +
        '<output class="package-card__line-subtotal"></output>';
      row.querySelector('.package-card__line-label').textContent = line.label;
      row.querySelector('.package-card__line-unit').textContent = cop.format(line.price) + ' c/u';
      row.querySelector('.package-card__line-qty').textContent = line.qty;
      row.querySelector('.package-card__line-subtotal').textContent = cop.format(line.qty * line.price);

      const dec = row.querySelector('[data-action="dec"]');
      dec.disabled = line.qty === 0;
      dec.addEventListener('click', () => setLineQty(line.key, line.qty - 1));
      row.querySelector('[data-action="inc"]').addEventListener('click', () => setLineQty(line.key, line.qty + 1));
      packageLinesEl.appendChild(row);
    });

    /* Con el paquete vacío se muestra la invitación a completar el formulario
       en lugar de una cobertura de "0 kg de 0 kg". */
    const hasPackage = pkgLines.length > 0;
    packageEmptyEl.hidden = hasPackage;
    packageCoverageEl.hidden = !hasPackage;
    packageTotalEl.hidden = !hasPackage;
    packageTotalEl.textContent = hasPackage ? cop.format(totalPrice) : '';

    /* Cobertura: se dice siempre cuánto falta o cuánto sobra frente a la
       cantidad recomendada, para que editar el paquete no deje dudas. */
    const diff = Math.round((coveredKg - totalKg) * 10) / 10;
    packageCoverageEl.classList.toggle('package-card__coverage--warn', diff < 0);
    if (hasPackage) {
      if (diff < 0) {
        packageCoverageEl.textContent = 'Te faltan ' + kg(-diff) + ' para los ' + kg(totalKg) + ' recomendados';
      } else if (diff > totalKg * 0.2) {
        /* Un excedente grande no es "margen": se dice que sobra. */
        packageCoverageEl.textContent = 'Te sobran ' + kg(diff) + ' sobre los ' + kg(totalKg) + ' recomendados';
      } else if (diff > 0) {
        packageCoverageEl.textContent = 'Cubre los ' + kg(totalKg) + ' recomendados · ' + kg(diff) + ' de margen extra';
      } else {
        packageCoverageEl.textContent = 'Cubre exactamente los ' + kg(totalKg) + ' recomendados';
      }
    } else {
      packageCoverageEl.textContent = '';
    }

    /* Precio por kilo: es el dato que explica por qué una presentación cuesta
       más que otra, en vez del "ahorro" contra una referencia inventada. */
    packageUnitEl.hidden = !(hasPackage && coveredKg > 0);
    if (hasPackage && coveredKg > 0) {
      packageUnitEl.textContent = cop.format(Math.round(totalPrice / coveredKg)) + ' por kilo · ' + kg(coveredKg) + ' en total';
    }

    /* Comparación honesta y verificable: la misma cantidad, comprada en la
       presentación más pequeña del catálogo. */
    const inSmallBags = Math.ceil(coveredKg / FORMATS.bag1.w) * FORMATS.bag1.p;
    const savings = inSmallBags - totalPrice;
    packageSavingsEl.hidden = !(hasPackage && savings > 0);
    if (hasPackage && savings > 0) {
      packageSavingsEl.textContent =
        'Ahorras ' + cop.format(savings) + ' frente a comprar la misma cantidad en bolsas de 1 kg';
    }

    /* Avisos de edición */
    packageResetEl.hidden = !(hasPackage && state.pkgEdited);
    if (rebuilt) showNotice();

    /* — Mensaje y enlace de WhatsApp — */
    const waMessage = hasPackage
      ? [
          'Hola Monacua Ice 👋 Quiero pedir hielo:',
          '',
          '*Para:* ' + settingLabel,
          '*Cantidad recomendada:* ' + kg(totalKg),
          '',
          '*Paquete (' + kg(coveredKg) + '):*',
          pkgLines
            .filter((l) => l.qty > 0)
            .map((l) => '• ' + l.qty + ' × ' + l.label + ' — ' + cop.format(l.qty * l.price))
            .join('\n'),
          '',
          '*Total productos:* ' + cop.format(totalPrice),
          '¿Me confirman envío y disponibilidad?',
        ].join('\n')
      : 'Hola Monacua Ice 👋 Quiero pedir hielo. ¿Me ayudan a definir la cantidad y la presentación?';
    whatsappQuoteBtn.href = 'https://wa.me/573102682677?text=' + encodeURIComponent(waMessage);
  }

  /* El +/- cambia únicamente esa línea. El resto del paquete se queda como
     está: es el cliente quien manda, y la cobertura le avisa si se pasó o
     se quedó corto. */
  function setLineQty(key, qty) {
    state.pkg = Object.assign({}, state.pkg, { [key]: Math.max(0, qty) });
    state.pkgEdited = true;
    render();
  }

  function resetPackage() {
    state.pkg = cheapestPack(state.pkgFor.totalKg, CATEGORIES[state.pkgCategory]);
    state.pkgEdited = false;
    render();
  }

  let noticeTimeout;
  function showNotice() {
    packageNoticeEl.hidden = false;
    clearTimeout(noticeTimeout);
    noticeTimeout = setTimeout(() => { packageNoticeEl.hidden = true; }, 5000);
  }

  /* ---------------------------------------------------------------------
   * Eventos
   * ------------------------------------------------------------------- */

  // Grupos de chips: ajuste, bebidas, ubicación, botellas, vasos (dentro del <form>)
  // y categoría de paquete (en la tarjeta de resultado, fuera del <form>).
  document.querySelectorAll('[data-chip-group]').forEach((group) => {
    group.addEventListener('click', (event) => {
      const btn = event.target.closest('.chip');
      if (!btn || !group.contains(btn)) return;
      group.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === btn)));

      /* Cambiar de presentación vuelve a armar el paquete; de eso se encarga
         render() al detectar que la categoría cambió. */
      state[group.dataset.chipGroup] = btn.dataset.value;
      render();
    });
  });

  function updateRangeFill(input) {
    const pct = ((Number(input.value) - Number(input.min)) / (Number(input.max) - Number(input.min))) * 100;
    input.style.setProperty('--fill', pct + '%');
  }

  peopleInput.addEventListener('input', () => {
    state.people = Number(peopleInput.value);
    peopleLabel.textContent = state.people + ' pers.';
    updateRangeFill(peopleInput);
    render();
  });

  hoursInput.addEventListener('input', () => {
    state.hours = Number(hoursInput.value);
    hoursLabel.textContent = state.hours + ' h';
    updateRangeFill(hoursInput);
    render();
  });

  packageResetEl.addEventListener('click', resetPackage);

  let linkTimeout;
  copyLinkBtn.addEventListener('click', () => {
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).catch(() => {});
    copyLinkBtn.textContent = 'Enlace copiado';
    clearTimeout(linkTimeout);
    linkTimeout = setTimeout(() => { copyLinkBtn.textContent = 'Copiar enlace de esta configuración'; }, 1800);
  });

  /* ---------------------------------------------------------------------
   * Cinta de casos de uso (marquee) — se genera dos veces para el bucle continuo
   * ------------------------------------------------------------------- */
  const marqueeTrack = document.getElementById('marquee-track');
  if (marqueeTrack) {
    const loop = USE_CASES.concat(USE_CASES);
    marqueeTrack.innerHTML = loop
      .map((uc) => '<span class="marquee-track__item">' + uc + '</span><span class="marquee-track__dot" aria-hidden="true">·</span>')
      .join('');
  }

  /* ---------------------------------------------------------------------
   * Tarjetas de producto en pantallas táctiles
   * El giro de la tarjeta se resuelve en CSS con :hover, que en un teléfono
   * no existe: ahí la tarjeta gira al tocarla.
   * ------------------------------------------------------------------- */
  if (window.matchMedia('(hover: none)').matches) {
    document.querySelectorAll('.product-card').forEach((card) => {
      card.addEventListener('click', () => card.classList.toggle('is-flipped'));
    });
  }

  /* ---------------------------------------------------------------------
   * Estado inicial
   * ------------------------------------------------------------------- */
  updateRangeFill(peopleInput);
  updateRangeFill(hoursInput);
  render();
})();
