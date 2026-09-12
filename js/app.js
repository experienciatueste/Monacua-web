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

  /** Reparte totalKg entre los formatos de una categoría, de mayor a menor,
   *  respetando cualquier cantidad que el usuario haya fijado manualmente. */
  function packGreedy(totalKg, keys, overrides) {
    let remaining = totalKg;
    const lines = keys.map((key, i) => {
      const f = FORMATS[key];
      let qty;
      if (overrides && key in overrides) {
        qty = overrides[key];
      } else if (i === keys.length - 1) {
        qty = remaining > 0 ? Math.ceil(remaining / f.w) : 0;
      } else {
        qty = Math.floor(remaining / f.w);
      }
      remaining -= qty * f.w;
      return { key, label: f.label, price: f.p, w: f.w, qty };
    });
    return lines.filter((l) => l.qty > 0 || (overrides && l.key in overrides));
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
    pkgOverrides: {},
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
  const packageSavingsEl = document.getElementById('package-savings');
  const whatsappQuoteBtn = document.getElementById('whatsapp-quote-btn');
  const copyLinkBtn = document.getElementById('copy-link-btn');

  /* ---------------------------------------------------------------------
   * Render
   * ------------------------------------------------------------------- */
  function render() {
    const { people, hours, setting, beverages, location, bottles, glasses, pkgCategory, pkgOverrides } = state;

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

    const pkgLines = packGreedy(totalKg, CATEGORIES[pkgCategory], pkgOverrides);
    const coveredKg = pkgLines.reduce((sum, l) => sum + l.qty * l.w, 0);
    const totalPrice = pkgLines.reduce((sum, l) => sum + l.qty * l.price, 0);
    const mostExpensive = Math.ceil(totalKg / FORMATS.bag1.w) * FORMATS.bag1.p;
    const savings = mostExpensive - totalPrice;
    const settingLabel = form.querySelector('[data-chip-group="setting"] [aria-pressed="true"]').textContent.trim().replace(/^\S+\s/, '');

    /* — Estimado — */
    estimateKgEl.textContent = kg(totalKg).replace(' kg', '');
    bdService.textContent = kg(service);
    bdBottles.textContent = kg(bottlesKg);
    bdGlasses.textContent = kg(glassesKg);
    bdClimate.textContent = kg(climate);
    bdSafety.textContent = kg(safety);

    /* — Líneas del paquete (con +/- editables) — */
    packageLinesEl.innerHTML = '';
    pkgLines.forEach((line) => {
      const row = document.createElement('div');
      row.className = 'package-card__line';
      row.innerHTML =
        '<strong class="package-card__line-label"></strong>' +
        '<div class="package-card__line-controls">' +
          '<span class="package-card__line-price"></span>' +
          '<button type="button" class="stepper-btn" data-action="dec" aria-label="Quitar uno">−</button>' +
          '<span class="package-card__line-qty"></span>' +
          '<button type="button" class="stepper-btn" data-action="inc" aria-label="Agregar uno">+</button>' +
        '</div>';
      row.querySelector('.package-card__line-label').textContent = line.label;
      row.querySelector('.package-card__line-price').textContent = cop.format(line.price);
      row.querySelector('.package-card__line-qty').textContent = line.qty;
      row.querySelector('[data-action="dec"]').addEventListener('click', () => setLineQty(line.key, line.qty - 1));
      row.querySelector('[data-action="inc"]').addEventListener('click', () => setLineQty(line.key, line.qty + 1));
      packageLinesEl.appendChild(row);
    });

    /* Con el paquete vacío se muestra la invitación a completar el formulario
       en lugar de una cobertura de "0 kg de 0 kg". */
    const hasPackage = pkgLines.length > 0;
    packageEmptyEl.hidden = hasPackage;
    packageCoverageEl.hidden = !hasPackage;
    packageTotalEl.hidden = !hasPackage;
    packageCoverageEl.textContent = hasPackage
      ? kg(coveredKg) + ' cubiertos de ' + kg(totalKg) + ' recomendados' +
        (coveredKg > totalKg + 0.01 ? ' · el excedente da margen extra' : '')
      : '';
    packageTotalEl.textContent = hasPackage ? cop.format(totalPrice) : '';

    if (savings > 0) {
      packageSavingsEl.textContent = 'Ahorras ' + cop.format(savings) + ' vs. la opción más cara';
      packageSavingsEl.hidden = false;
    } else {
      packageSavingsEl.hidden = true;
    }

    /* — Mensaje y enlace de WhatsApp — */
    const waMessage = hasPackage
      ? [
          'Hola Monacua Ice 👋 Quiero pedir hielo:',
          '',
          '*Para:* ' + settingLabel,
          '*Cantidad recomendada:* ' + kg(totalKg),
          '',
          '*Paquete:*',
          pkgLines.map((l) => '• ' + l.qty + ' × ' + l.label + ' — ' + cop.format(l.qty * l.price)).join('\n'),
          '',
          '*Total productos:* ' + cop.format(totalPrice),
          '¿Me confirman envío y disponibilidad?',
        ].join('\n')
      : 'Hola Monacua Ice 👋 Quiero pedir hielo. ¿Me ayudan a definir la cantidad y la presentación?';
    whatsappQuoteBtn.href = 'https://wa.me/573102682677?text=' + encodeURIComponent(waMessage);
  }

  function setLineQty(key, qty) {
    state.pkgOverrides = Object.assign({}, state.pkgOverrides, { [key]: Math.max(0, qty) });
    render();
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

      const key = group.dataset.chipGroup;
      if (key === 'pkgCategory') {
        state.pkgCategory = btn.dataset.value;
        state.pkgOverrides = {};
      } else {
        state[key] = btn.dataset.value;
      }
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
