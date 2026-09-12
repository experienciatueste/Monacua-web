/* Copia del ProductCard del Monacua Ice Design System con el giro del empaque en 3D real:
   perspectiva corta (760px), eje ligeramente inclinado y caras separadas en Z para que la bolsa
   tenga volumen al girar en lugar de aplastarse como una carta. El fondo del figure no gira. */
(function () {
  const R = window.React;

  function ProductCard3D(props) {
    const {
      image, imageAlt = '', imageWidth = '88%',
      imageBack, imageBackAlt = '', imageBackWidth,
      label, title, description, idealFor, price,
      priceLabel = 'Precio de referencia',
      figureHeight = 460,
      imageAlign = 'end', imageOffsetY = 0,
      style, ...rest
    } = props;

    const [flipped, setFlipped] = R.useState(false);
    const depth = 26;
    const persp = 760;
    // compensa la magnificación de perspectiva que introduce translateZ
    const zFix = ' scale(' + ((persp - depth) / persp).toFixed(4) + ')';

    const face = {
      position: 'absolute', inset: 0, display: 'grid', placeItems: imageAlign + ' center',
      backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden'
    };
    const img = {
      display: 'block', height: 'calc(100% - 22px)', maxHeight: '100%',
      objectFit: 'contain', objectPosition: 'center ' + (imageAlign === 'center' ? 'center' : 'bottom'),
      marginBottom: Number(imageOffsetY) || 0
    };

    return R.createElement('article', Object.assign({
      style: Object.assign({ position: 'relative', display: 'flex', minWidth: 0, height: '100%', flexDirection: 'column' }, style)
    }, rest),
      R.createElement('figure', {
        onMouseEnter: () => imageBack && setFlipped(true),
        onMouseLeave: () => setFlipped(false),
        style: {
          position: 'relative', height: figureHeight, margin: 0, overflow: 'hidden',
          perspective: persp, perspectiveOrigin: '50% 50%',
          background: 'transparent'
        }
      },
        R.createElement('div', {
          style: {
            position: 'absolute', inset: 0, transformStyle: 'preserve-3d',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            transition: 'transform 760ms cubic-bezier(0.34,0.52,0.24,1)'
          }
        },
          R.createElement('div', { style: Object.assign({}, face, { transform: 'translateZ(' + depth + 'px)' + zFix }) },
            image && R.createElement('img', {
              src: image, alt: imageAlt, loading: 'lazy', decoding: 'async',
              style: Object.assign({}, img, { width: imageWidth })
            })
          ),
          imageBack && R.createElement('div', { style: Object.assign({}, face, { transform: 'rotateY(180deg) translateZ(' + depth + 'px)' + zFix }) },
            R.createElement('img', {
              src: imageBack, alt: imageBackAlt, loading: 'lazy', decoding: 'async',
              style: Object.assign({}, img, { width: imageBackWidth || imageWidth })
            })
          )
        )
      ),
      R.createElement('div', {
        style: {
          display: 'flex', flexDirection: 'column', flex: '1 1 auto', paddingTop: 25, paddingInline: '17px 20px',
          borderTop: '1px solid var(--brand-primary)', background: 'var(--surface)'
        }
      },
        R.createElement('p', {
          style: {
            margin: '0 0 11px', color: 'var(--brand-primary)', fontFamily: 'var(--sans)',
            fontSize: 10, fontWeight: 800, letterSpacing: '0.15em', lineHeight: 1.4, textTransform: 'uppercase'
          }
        }, label),
        R.createElement('h3', {
          style: {
            maxWidth: '17ch', margin: '0 0 13px', color: 'var(--brand-deep)', fontFamily: 'var(--sans)',
            fontSize: 'var(--text-h3)', fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.04
          }
        }, title),
        description && R.createElement('p', {
          style: { maxWidth: '34ch', margin: '0 0 16px', color: 'var(--muted)', fontFamily: 'var(--sans)', fontSize: 14, lineHeight: 1.55 }
        }, description),
        idealFor && R.createElement('p', {
          style: { maxWidth: '36ch', margin: '0 0 17px', color: 'var(--brand-deep)', fontFamily: 'var(--sans)', fontSize: 12, lineHeight: 1.5 }
        }, R.createElement('strong', { style: { fontWeight: 800 } }, 'Ideal para:'), ' ', idealFor),
        price && R.createElement('p', {
          style: {
            display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 14,
            maxWidth: '36ch', margin: '0', marginTop: 'auto', paddingTop: 13, borderTop: '1px solid var(--tint-accent-18)'
          }
        },
          R.createElement('span', { style: { color: 'var(--muted-soft)', fontFamily: 'var(--sans)', fontSize: 11 } }, priceLabel),
          R.createElement('strong', {
            style: { color: 'var(--brand-primary)', fontFamily: 'var(--mono)', fontSize: 17, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }
          }, price)
        )
      )
    );
  }

  window.MonacuaFlip = { ProductCard3D };
})();
