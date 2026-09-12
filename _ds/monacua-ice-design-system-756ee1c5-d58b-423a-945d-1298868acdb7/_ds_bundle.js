/* @ds-bundle: {"format":4,"namespace":"MonacuaIceDesignSystem_756ee1","components":[{"name":"CatalogTable","sourcePath":"components/content/CatalogTable.jsx"},{"name":"FaqItem","sourcePath":"components/content/FaqItem.jsx"},{"name":"OperationItem","sourcePath":"components/content/OperationItem.jsx"},{"name":"ProductCard","sourcePath":"components/content/ProductCard.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"SectionIntro","sourcePath":"components/core/SectionIntro.jsx"},{"name":"TextLink","sourcePath":"components/core/TextLink.jsx"},{"name":"ChoiceChip","sourcePath":"components/forms/ChoiceChip.jsx"},{"name":"ChoiceGroup","sourcePath":"components/forms/ChoiceChip.jsx"},{"name":"RangeField","sourcePath":"components/forms/RangeField.jsx"},{"name":"SelectField","sourcePath":"components/forms/SelectField.jsx"},{"name":"Stepper","sourcePath":"components/forms/Stepper.jsx"},{"name":"EstimateCard","sourcePath":"components/quote/EstimateCard.jsx"},{"name":"PackageCard","sourcePath":"components/quote/PackageCard.jsx"},{"name":"WHATSAPP_PHONE","sourcePath":"components/quote/WhatsAppQuoteLink.jsx"},{"name":"WhatsAppQuoteLink","sourcePath":"components/quote/WhatsAppQuoteLink.jsx"}],"sourceHashes":{"components/content/CatalogTable.jsx":"d6a421570f16","components/content/FaqItem.jsx":"513923bab2f0","components/content/OperationItem.jsx":"aa4b6ad57e87","components/content/ProductCard.jsx":"e019d174e2b3","components/core/Button.jsx":"5e4fa7b2358e","components/core/Eyebrow.jsx":"96d64b0d26fa","components/core/SectionIntro.jsx":"ca336c480a23","components/core/TextLink.jsx":"ab1fe2a360df","components/forms/ChoiceChip.jsx":"05959963063a","components/forms/RangeField.jsx":"af3d3a14930d","components/forms/SelectField.jsx":"cc5b8620b765","components/forms/Stepper.jsx":"a602f309a1db","components/quote/EstimateCard.jsx":"4019ea09ecff","components/quote/PackageCard.jsx":"001889885481","components/quote/WhatsAppQuoteLink.jsx":"e02229aec856","ui_kits/monacua-info/Calculator.jsx":"03150474c3ed","ui_kits/monacua-info/Catalog.jsx":"99d7d13c5202","ui_kits/monacua-info/Chrome.jsx":"134b96a8e83e","ui_kits/monacua-info/Closing.jsx":"8b761128bfd4"},"inlinedExternals":[],"unexposedExports":[{"name":"buildWhatsAppUrl","sourcePath":"components/quote/WhatsAppQuoteLink.jsx"}]} */

(() => {

const __ds_ns = (window.MonacuaIceDesignSystem_756ee1 = window.MonacuaIceDesignSystem_756ee1 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/CatalogTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function CatalogTable({
  rows = [],
  columns = ['Formato', 'Presentación', 'Peso', 'Valor de referencia'],
  caption,
  style,
  ...rest
}) {
  const th = {
    padding: '17px 14px',
    borderBottom: '1px solid var(--border)',
    color: 'var(--muted-soft)',
    fontFamily: 'var(--sans)',
    fontSize: 10,
    fontWeight: 800,
    letterSpacing: '0.12em',
    lineHeight: 1.4,
    textAlign: 'left',
    textTransform: 'uppercase'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      overflowX: 'auto',
      borderTop: '1px solid var(--border)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("table", {
    style: {
      width: '100%',
      minWidth: 640,
      borderCollapse: 'collapse',
      textAlign: 'left'
    }
  }, caption && /*#__PURE__*/React.createElement("caption", {
    style: {
      position: 'absolute',
      width: 1,
      height: 1,
      overflow: 'hidden',
      clip: 'rect(0,0,0,0)'
    }
  }, caption), /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map((c, i) => /*#__PURE__*/React.createElement("th", {
    key: c,
    scope: "col",
    style: {
      ...th,
      paddingLeft: i === 0 ? 0 : 14,
      paddingRight: i === columns.length - 1 ? 0 : 14,
      textAlign: i === columns.length - 1 ? 'right' : 'left'
    }
  }, c)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((r, ri) => /*#__PURE__*/React.createElement("tr", {
    key: ri
  }, r.map((cell, ci) => {
    const last = ci === r.length - 1;
    const base = {
      padding: '17px 14px',
      paddingLeft: ci === 0 ? 0 : 14,
      paddingRight: last ? 0 : 14,
      borderBottom: '1px solid var(--border)',
      fontFamily: 'var(--sans)',
      fontSize: 13,
      lineHeight: 1.4,
      textAlign: last ? 'right' : 'left'
    };
    if (ci === 0) return /*#__PURE__*/React.createElement("th", {
      key: ci,
      scope: "row",
      style: {
        ...base,
        color: 'var(--brand-deep)',
        fontWeight: 800
      }
    }, cell);
    return /*#__PURE__*/React.createElement("td", {
      key: ci,
      style: {
        ...base,
        color: last ? 'var(--brand-primary)' : 'var(--muted)',
        fontFamily: last ? 'var(--mono)' : 'var(--sans)',
        fontWeight: last ? 750 : 400,
        fontVariantNumeric: last ? 'tabular-nums' : 'normal',
        whiteSpace: last ? 'nowrap' : 'normal'
      }
    }, cell);
  }))))));
}
Object.assign(__ds_scope, { CatalogTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/CatalogTable.jsx", error: String((e && e.message) || e) }); }

// components/content/FaqItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function FaqItem({
  question,
  children,
  defaultOpen = false,
  style,
  ...rest
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return /*#__PURE__*/React.createElement("details", _extends({
    open: open,
    onToggle: e => setOpen(e.currentTarget.open),
    style: {
      borderBottom: '1px solid var(--border)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("summary", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 24,
      minHeight: 68,
      padding: '17px 0',
      color: 'var(--brand-deep)',
      cursor: 'pointer',
      fontFamily: 'var(--sans)',
      fontSize: 16,
      fontWeight: 750,
      lineHeight: 1.3,
      listStyle: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      maxWidth: '40ch'
    }
  }, question), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      flex: 'none',
      color: 'var(--brand-primary)',
      fontSize: 22,
      fontWeight: 400,
      transform: open ? 'rotate(45deg)' : 'none',
      transition: 'transform var(--duration-fast) var(--ease)'
    }
  }, "+")), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: '60ch',
      margin: '-2px 0 24px',
      color: 'var(--muted)',
      fontFamily: 'var(--sans)',
      fontSize: 14,
      lineHeight: 1.6
    }
  }, children));
}
Object.assign(__ds_scope, { FaqItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/FaqItem.jsx", error: String((e && e.message) || e) }); }

// components/content/OperationItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function OperationItem({
  label,
  title,
  children,
  divider = true,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("article", _extends({
    style: {
      padding: divider ? '24px 0 27px' : '0 0 27px',
      borderTop: divider ? '1px solid var(--border)' : 0,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      marginBottom: 11,
      color: 'var(--brand-primary)',
      fontFamily: 'var(--sans)',
      fontSize: 10,
      fontWeight: 800,
      letterSpacing: '0.16em',
      textTransform: 'uppercase'
    }
  }, label), /*#__PURE__*/React.createElement("h3", {
    style: {
      maxWidth: '22ch',
      margin: '0 0 9px',
      color: 'var(--brand-deep)',
      fontFamily: 'var(--sans)',
      fontSize: 21,
      fontWeight: 700,
      letterSpacing: '-0.035em',
      lineHeight: 1.08
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: '42ch',
      margin: 0,
      color: 'var(--muted)',
      fontFamily: 'var(--sans)',
      fontSize: 14,
      lineHeight: 1.55
    }
  }, children));
}
Object.assign(__ds_scope, { OperationItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/OperationItem.jsx", error: String((e && e.message) || e) }); }

// components/content/ProductCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ProductCard({
  image,
  imageAlt = '',
  imageWidth = '88%',
  imageBack,
  imageBackAlt = '',
  imageBackWidth,
  label,
  title,
  description,
  idealFor,
  price,
  priceLabel = 'Precio de referencia',
  figureHeight = 460,
  style,
  ...rest
}) {
  const [flipped, setFlipped] = React.useState(false);
  const face = {
    position: 'absolute',
    inset: 0,
    display: 'grid',
    placeItems: 'end center',
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden'
  };
  const img = {
    display: 'block',
    height: 'calc(100% - 22px)',
    maxHeight: '100%',
    objectFit: 'contain',
    objectPosition: 'center bottom'
  };
  return /*#__PURE__*/React.createElement("article", _extends({
    style: {
      position: 'relative',
      display: 'flex',
      minWidth: 0,
      flexDirection: 'column',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("figure", {
    onMouseEnter: () => imageBack && setFlipped(true),
    onMouseLeave: () => setFlipped(false),
    style: {
      position: 'relative',
      height: figureHeight,
      margin: 0,
      overflow: 'hidden',
      perspective: 1400,
      background: 'linear-gradient(180deg, rgba(2,13,29,0.34) 0%, rgba(2,13,29,0.12) 52%, rgba(2,13,29,0.42) 100%)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      transformStyle: 'preserve-3d',
      transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
      transition: 'transform 620ms cubic-bezier(0.22,0.61,0.36,1)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: face
  }, image && /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: imageAlt,
    loading: "lazy",
    decoding: "async",
    style: {
      ...img,
      width: imageWidth
    }
  })), imageBack && /*#__PURE__*/React.createElement("div", {
    style: {
      ...face,
      transform: 'rotateY(180deg)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: imageBack,
    alt: imageBackAlt,
    loading: "lazy",
    decoding: "async",
    style: {
      ...img,
      width: imageBackWidth || imageWidth
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 auto',
      paddingTop: 25,
      paddingInline: '17px 20px',
      borderTop: '1px solid var(--brand-primary)',
      background: 'var(--surface)'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 11px',
      color: 'var(--brand-primary)',
      fontFamily: 'var(--sans)',
      fontSize: 10,
      fontWeight: 800,
      letterSpacing: '0.15em',
      lineHeight: 1.4,
      textTransform: 'uppercase'
    }
  }, label), /*#__PURE__*/React.createElement("h3", {
    style: {
      maxWidth: '17ch',
      margin: '0 0 13px',
      color: 'var(--brand-deep)',
      fontFamily: 'var(--sans)',
      fontSize: 'var(--text-h3)',
      fontWeight: 700,
      letterSpacing: '-0.04em',
      lineHeight: 1.04
    }
  }, title), description && /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: '34ch',
      margin: '0 0 16px',
      color: 'var(--muted)',
      fontFamily: 'var(--sans)',
      fontSize: 14,
      lineHeight: 1.55
    }
  }, description), idealFor && /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: '36ch',
      margin: '0 0 17px',
      color: 'var(--brand-deep)',
      fontFamily: 'var(--sans)',
      fontSize: 12,
      lineHeight: 1.5
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      fontWeight: 800
    }
  }, "Ideal para:"), " ", idealFor), price && /*#__PURE__*/React.createElement("p", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      gap: 14,
      maxWidth: '36ch',
      margin: 0,
      paddingTop: 13,
      borderTop: '1px solid var(--tint-accent-18)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--muted-soft)',
      fontFamily: 'var(--sans)',
      fontSize: 11
    }
  }, priceLabel), /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--brand-primary)',
      fontFamily: 'var(--mono)',
      fontSize: 17,
      fontVariantNumeric: 'tabular-nums',
      whiteSpace: 'nowrap'
    }
  }, price))));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ProductCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const variants = {
  primary: {
    color: 'var(--white)',
    background: 'var(--brand-primary)',
    boxShadow: 'var(--shadow-accent)'
  },
  dark: {
    color: 'var(--white)',
    background: 'var(--brand-deep)'
  },
  light: {
    color: 'var(--brand-deep)',
    background: 'var(--white)'
  },
  outlineLight: {
    color: 'var(--brand-deep)',
    borderColor: 'rgba(48,46,93,0.24)',
    background: 'transparent'
  },
  whatsapp: {
    color: 'var(--white)',
    background: 'var(--whatsapp)',
    boxShadow: 'var(--shadow-whatsapp)'
  },
  quiet: {
    color: 'var(--brand-deep)',
    borderColor: 'var(--border-strong)',
    background: 'var(--surface-raised)'
  }
};
function Button({
  variant = 'primary',
  size = 'md',
  wide = false,
  as,
  href,
  disabled = false,
  style,
  children,
  ...rest
}) {
  const Tag = as || (href ? 'a' : 'button');
  const base = {
    display: wide ? 'flex' : 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    minHeight: size === 'sm' ? 42 : 52,
    padding: size === 'sm' ? '0 16px' : '0 22px',
    border: '1px solid transparent',
    borderRadius: 'var(--radius-pill)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'var(--sans)',
    fontSize: size === 'sm' ? 12 : 14,
    fontWeight: 750,
    lineHeight: 1,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    width: wide ? '100%' : undefined,
    opacity: disabled ? 0.45 : 1,
    transition: 'var(--transition-control)'
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    "aria-disabled": disabled || undefined,
    disabled: Tag === 'button' ? disabled : undefined,
    style: {
      ...base,
      ...variants[variant],
      ...style
    },
    onMouseEnter: e => {
      if (!disabled) {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = variants[variant].boxShadow || 'var(--shadow-soft)';
      }
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'none';
      e.currentTarget.style.boxShadow = variants[variant].boxShadow || 'none';
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Eyebrow({
  children,
  tone = 'accent',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("p", _extends({
    style: {
      margin: '0 0 17px',
      color: tone === 'accent' ? 'var(--brand-primary)' : 'var(--muted-soft)',
      fontFamily: 'var(--sans)',
      fontSize: 10,
      fontWeight: 800,
      letterSpacing: '0.18em',
      lineHeight: 1.4,
      textTransform: 'uppercase',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionIntro.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function SectionIntro({
  eyebrow,
  title,
  description,
  align = 'start',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      maxWidth: 650,
      marginBottom: 52,
      textAlign: align === 'center' ? 'center' : 'start',
      marginInline: align === 'center' ? 'auto' : undefined,
      ...style
    }
  }, rest), eyebrow && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: '0 0 16px',
      color: 'var(--brand-deep)',
      fontFamily: 'var(--sans)',
      fontSize: 'var(--text-h2)',
      fontWeight: 700,
      letterSpacing: '-0.065em',
      lineHeight: 1.02,
      textWrap: 'pretty'
    }
  }, title), description && /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 590,
      margin: 0,
      color: 'var(--muted)',
      fontFamily: 'var(--sans)',
      fontSize: 16,
      lineHeight: 1.6
    }
  }, description));
}
Object.assign(__ds_scope, { SectionIntro });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionIntro.jsx", error: String((e && e.message) || e) }); }

// components/core/TextLink.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function TextLink({
  href = '#',
  arrow = true,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      color: 'var(--brand-deep)',
      fontFamily: 'var(--sans)',
      fontSize: 14,
      fontWeight: 750,
      textDecoration: 'none',
      ...style
    },
    onMouseEnter: e => {
      const s = e.currentTarget.querySelector('span');
      if (s) s.style.transform = 'translate(2px,-2px)';
    },
    onMouseLeave: e => {
      const s = e.currentTarget.querySelector('span');
      if (s) s.style.transform = 'none';
    }
  }, rest), children, arrow && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      transition: 'transform var(--duration-fast) var(--ease)'
    }
  }, "\u2197"));
}
Object.assign(__ds_scope, { TextLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/TextLink.jsx", error: String((e && e.message) || e) }); }

// components/forms/ChoiceChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ChoiceChip({
  selected = false,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-pressed": selected,
    style: {
      display: 'inline-flex',
      minHeight: 44,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 14px',
      border: `1px solid ${selected ? 'var(--brand-primary)' : 'var(--border-strong)'}`,
      borderRadius: 'var(--radius-pill)',
      color: selected ? 'var(--white)' : 'var(--brand-ink)',
      background: selected ? 'var(--brand-primary)' : 'var(--surface-raised)',
      boxShadow: selected ? 'var(--shadow-chip)' : 'none',
      cursor: 'pointer',
      fontFamily: 'var(--sans)',
      fontSize: 13,
      fontWeight: 600,
      whiteSpace: 'nowrap',
      transition: 'var(--transition-control)',
      ...style
    },
    onMouseEnter: e => {
      e.currentTarget.style.transform = 'translateY(-1px)';
      if (!selected) e.currentTarget.style.borderColor = 'var(--brand-primary)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'none';
      if (!selected) e.currentTarget.style.borderColor = 'var(--border-strong)';
    }
  }, rest), children);
}
function ChoiceGroup({
  legend,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("fieldset", _extends({
    style: {
      minWidth: 0,
      margin: '0 0 28px',
      padding: 0,
      border: 0,
      ...style
    }
  }, rest), legend && /*#__PURE__*/React.createElement("legend", {
    style: {
      marginBottom: 12,
      padding: 0,
      color: 'var(--brand-deep)',
      fontFamily: 'var(--sans)',
      fontSize: 15,
      fontWeight: 700,
      lineHeight: 1.35
    }
  }, legend), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8
    }
  }, children));
}
Object.assign(__ds_scope, { ChoiceChip, ChoiceGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/ChoiceChip.jsx", error: String((e && e.message) || e) }); }

// components/forms/RangeField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function RangeField({
  value,
  min = 1,
  max = 500,
  onChange,
  label,
  hint,
  style,
  ...rest
}) {
  const pct = (value - min) / (max - min) * 100;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'grid',
      gap: 9,
      ...style
    }
  }, rest), label && /*#__PURE__*/React.createElement("label", {
    style: {
      color: 'var(--brand-deep)',
      fontFamily: 'var(--sans)',
      fontSize: 15,
      fontWeight: 700
    }
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "range",
    value: value,
    min: min,
    max: max,
    onChange: e => onChange && onChange(Number(e.target.value)),
    style: {
      width: '100%',
      height: 6,
      margin: '4px 0 0',
      appearance: 'none',
      WebkitAppearance: 'none',
      borderRadius: 'var(--radius-pill)',
      background: `linear-gradient(to right, var(--brand-primary) 0 ${pct}%, #dfe3f0 ${pct}% 100%)`,
      cursor: 'pointer'
    }
  }), hint && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: 'var(--muted-soft)',
      fontFamily: 'var(--sans)',
      fontSize: 12,
      lineHeight: 1.45
    }
  }, hint));
}
Object.assign(__ds_scope, { RangeField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/RangeField.jsx", error: String((e && e.message) || e) }); }

// components/forms/SelectField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function SelectField({
  label,
  hint,
  error,
  options = [],
  value,
  onChange,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 9,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      color: 'var(--brand-deep)',
      fontFamily: 'var(--sans)',
      fontSize: 15,
      fontWeight: 700
    }
  }, label), /*#__PURE__*/React.createElement("select", _extends({
    value: value,
    onChange: onChange,
    style: {
      width: '100%',
      minHeight: 50,
      padding: '0 14px',
      border: `1px solid ${error ? 'var(--error)' : 'var(--border-strong)'}`,
      borderRadius: 'var(--control-radius)',
      color: 'var(--brand-ink)',
      background: 'var(--surface)',
      cursor: 'pointer',
      fontFamily: 'var(--sans)',
      fontSize: 15
    }
  }, rest), options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))), hint && !error && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: 'var(--muted-soft)',
      fontFamily: 'var(--sans)',
      fontSize: 12,
      lineHeight: 1.45
    }
  }, hint), error && /*#__PURE__*/React.createElement("p", {
    role: "alert",
    style: {
      margin: 0,
      color: 'var(--error)',
      fontFamily: 'var(--sans)',
      fontSize: 12,
      lineHeight: 1.45
    }
  }, error));
}
Object.assign(__ds_scope, { SelectField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SelectField.jsx", error: String((e && e.message) || e) }); }

// components/forms/Stepper.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function RoundButton({
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    style: {
      display: 'inline-grid',
      minWidth: 44,
      minHeight: 44,
      placeItems: 'center',
      padding: 0,
      border: '1px solid var(--border-strong)',
      borderRadius: '50%',
      color: 'var(--brand-deep)',
      background: 'var(--surface-raised)',
      cursor: 'pointer',
      fontFamily: 'var(--sans)',
      fontSize: 20,
      lineHeight: 1,
      transition: 'var(--transition-control)'
    },
    onMouseEnter: e => {
      e.currentTarget.style.transform = 'translateY(-1px)';
      e.currentTarget.style.borderColor = 'var(--brand-primary)';
      e.currentTarget.style.background = 'var(--brand-soft)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'none';
      e.currentTarget.style.borderColor = 'var(--border-strong)';
      e.currentTarget.style.background = 'var(--surface-raised)';
    }
  }, rest), children);
}
function Stepper({
  value,
  min = 1,
  max = 10000,
  onChange,
  label = 'Cantidad',
  style,
  ...rest
}) {
  const set = v => onChange && onChange(Math.min(max, Math.max(min, v)));
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "group",
    "aria-label": label,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(RoundButton, {
    "aria-label": "Restar",
    onClick: () => set(Number(value) - 1)
  }, "\u2212"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    inputMode: "numeric",
    onChange: e => set(Number(e.target.value)),
    style: {
      width: '6ch',
      padding: 0,
      border: 0,
      color: 'var(--brand-primary)',
      background: 'transparent',
      fontFamily: 'var(--mono)',
      fontSize: 18,
      fontVariantNumeric: 'tabular-nums',
      textAlign: 'center'
    }
  }), /*#__PURE__*/React.createElement(RoundButton, {
    "aria-label": "Sumar",
    onClick: () => set(Number(value) + 1)
  }, "+"));
}
Object.assign(__ds_scope, { Stepper });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Stepper.jsx", error: String((e && e.message) || e) }); }

// components/quote/EstimateCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function EstimateCard({
  heading = 'Tu pedido recomendado',
  mark = 'HIELO',
  kg,
  unit = 'kg aprox.',
  summary,
  breakdown = [],
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("section", _extends({
    style: {
      padding: 31,
      borderRadius: 'var(--radius)',
      color: 'var(--white)',
      background: 'var(--brand-primary)',
      boxShadow: 'var(--shadow)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      marginBottom: 18,
      color: 'rgba(255,255,255,0.78)',
      fontFamily: 'var(--sans)',
      fontSize: 11,
      fontWeight: 750,
      letterSpacing: '0.18em',
      lineHeight: 1.4,
      textTransform: 'uppercase'
    }
  }, /*#__PURE__*/React.createElement("span", null, heading), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'rgba(255,255,255,0.62)',
      fontSize: 10,
      letterSpacing: '0.14em'
    }
  }, mark)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 12,
      marginBottom: 15
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--mono)',
      fontSize: 'clamp(66px,8vw,88px)',
      fontWeight: 400,
      letterSpacing: '-0.09em',
      lineHeight: 0.86
    }
  }, kg), /*#__PURE__*/React.createElement("small", {
    style: {
      paddingBottom: 8,
      color: 'rgba(255,255,255,0.78)',
      fontFamily: 'var(--sans)',
      fontSize: 16,
      fontWeight: 700
    }
  }, unit)), summary && /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: '44ch',
      margin: '0 0 25px',
      color: 'rgba(255,255,255,0.88)',
      fontFamily: 'var(--sans)',
      fontSize: 14,
      lineHeight: 1.5
    }
  }, summary), /*#__PURE__*/React.createElement("ul", {
    style: {
      display: 'grid',
      margin: 0,
      padding: 0,
      listStyle: 'none'
    }
  }, breakdown.map(b => /*#__PURE__*/React.createElement("li", {
    key: b.label,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 18,
      paddingBlock: 12,
      borderTop: '1px solid rgba(255,255,255,0.2)',
      color: 'rgba(255,255,255,0.76)',
      fontFamily: 'var(--sans)',
      fontSize: 12,
      lineHeight: 1.3
    }
  }, /*#__PURE__*/React.createElement("span", null, b.label), /*#__PURE__*/React.createElement("output", {
    style: {
      color: 'var(--white)',
      fontFamily: 'var(--mono)',
      fontSize: 12,
      fontVariantNumeric: 'tabular-nums',
      whiteSpace: 'nowrap'
    }
  }, b.value)))));
}
Object.assign(__ds_scope, { EstimateCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/quote/EstimateCard.jsx", error: String((e && e.message) || e) }); }

// components/quote/PackageCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function PackageCard({
  ribbon = 'Listo para cotizar',
  heading = 'Presentación sugerida',
  title,
  lines = [],
  coverage,
  totalLabel = 'Precio de referencia',
  total,
  note,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("section", _extends({
    style: {
      position: 'relative',
      minWidth: 0,
      padding: '40px 30px 28px',
      border: '2px solid var(--brand-primary)',
      borderRadius: 'var(--radius)',
      background: 'var(--surface-raised)',
      boxShadow: 'var(--shadow-soft)',
      ...style
    }
  }, rest), ribbon && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -14,
      left: 22,
      padding: '6px 13px',
      borderRadius: 'var(--radius-pill)',
      color: 'var(--white)',
      background: 'var(--brand-primary)',
      fontFamily: 'var(--sans)',
      fontSize: 10,
      fontWeight: 800,
      letterSpacing: '0.04em',
      textTransform: 'uppercase'
    }
  }, ribbon), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 6,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--muted-soft)',
      fontFamily: 'var(--sans)',
      fontSize: 11
    }
  }, heading), /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--brand-deep)',
      fontFamily: 'var(--sans)',
      fontSize: 20,
      letterSpacing: '-0.03em',
      lineHeight: 1.15
    }
  }, title)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 4
    }
  }, lines.map(l => /*#__PURE__*/React.createElement("div", {
    key: l.name,
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) auto',
      gap: 8,
      alignItems: 'center',
      paddingBlock: 11,
      borderTop: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      minWidth: 0,
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      overflow: 'hidden',
      color: 'var(--brand-deep)',
      fontFamily: 'var(--sans)',
      fontSize: 13,
      fontWeight: 800,
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, l.name), l.detail && /*#__PURE__*/React.createElement("small", {
    style: {
      color: 'var(--muted-soft)',
      fontFamily: 'var(--sans)',
      fontSize: 10
    }
  }, l.detail)), /*#__PURE__*/React.createElement("output", {
    style: {
      color: 'var(--brand-ink)',
      fontFamily: 'var(--mono)',
      fontSize: 14,
      fontVariantNumeric: 'tabular-nums'
    }
  }, l.value)))), coverage && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '13px 0 18px',
      color: 'var(--muted)',
      fontFamily: 'var(--sans)',
      fontSize: 12,
      lineHeight: 1.45
    }
  }, coverage), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'end',
      justifyContent: 'space-between',
      gap: 16,
      paddingTop: 15,
      borderTop: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--muted-soft)',
      fontFamily: 'var(--sans)',
      fontSize: 11
    }
  }, totalLabel), /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--brand-primary)',
      fontFamily: 'var(--mono)',
      fontSize: 24,
      fontWeight: 700,
      fontVariantNumeric: 'tabular-nums',
      whiteSpace: 'nowrap'
    }
  }, total)), note && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '13px 0 19px',
      color: 'var(--muted-soft)',
      fontFamily: 'var(--sans)',
      fontSize: 11,
      lineHeight: 1.5
    }
  }, note), children);
}
Object.assign(__ds_scope, { PackageCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/quote/PackageCard.jsx", error: String((e && e.message) || e) }); }

// components/quote/WhatsAppQuoteLink.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const WHATSAPP_PHONE = '573102682677';
function buildWhatsAppUrl(message, phone = WHATSAPP_PHONE) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
function WhatsAppQuoteLink({
  message = 'Hola, quiero cotizar hielo',
  phone = WHATSAPP_PHONE,
  variant = 'whatsapp',
  wide = false,
  children = 'Solicitar cotización por WhatsApp',
  ...rest
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.Button, _extends({
    variant: variant,
    wide: wide,
    href: buildWhatsAppUrl(message, phone),
    target: "_blank",
    rel: "noopener"
  }, rest), children);
}
Object.assign(__ds_scope, { WHATSAPP_PHONE, buildWhatsAppUrl, WhatsAppQuoteLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/quote/WhatsAppQuoteLink.jsx", error: String((e && e.message) || e) }); }

// ui_kits/monacua-info/Calculator.jsx
try { (() => {
const {
  SectionIntro,
  ChoiceChip,
  ChoiceGroup,
  Stepper,
  RangeField,
  SelectField,
  Button,
  EstimateCard,
  PackageCard,
  WhatsAppQuoteLink
} = window.MonacuaIceDesignSystem_756ee1;
const FORMATS = {
  bag1: {
    weight: 1,
    price: 2500,
    label: 'Bolsa de 1 kg',
    detail: 'Presentación individual',
    singular: 'bolsa de 1 kg',
    plural: 'bolsas de 1 kg'
  },
  bag25: {
    weight: 2.5,
    price: 5000,
    label: 'Bolsa de 2,5 kg',
    detail: 'Presentación individual',
    singular: 'bolsa de 2,5 kg',
    plural: 'bolsas de 2,5 kg'
  },
  bag4: {
    weight: 4,
    price: 7000,
    label: 'Bolsa de 4 kg',
    detail: 'Presentación individual',
    singular: 'bolsa de 4 kg',
    plural: 'bolsas de 4 kg'
  },
  paca25: {
    weight: 12.5,
    price: 22000,
    label: 'Paca de 5 bolsas de 2,5 kg',
    detail: '5 bolsas de 2,5 kg',
    singular: 'paca de 5 bolsas de 2,5 kg',
    plural: 'pacas de 5 bolsas de 2,5 kg'
  },
  bulk10: {
    weight: 10,
    price: 18000,
    label: 'Bulto de 10 kg',
    detail: 'Presentación individual',
    singular: 'bulto de 10 kg',
    plural: 'bultos de 10 kg'
  },
  bulk30: {
    weight: 30,
    price: 45000,
    label: 'Bulto de 30 kg',
    detail: 'Presentación individual',
    singular: 'bulto de 30 kg',
    plural: 'bultos de 30 kg'
  },
  block15: {
    weight: 15,
    price: 15000,
    label: 'Bloque cuarto de 15 kg',
    detail: 'Presentación individual',
    singular: 'bloque cuarto de 15 kg',
    plural: 'bloques cuarto de 15 kg'
  },
  block60: {
    weight: 60,
    price: 50000,
    label: 'Bloque completo de 60 kg',
    detail: 'Presentación individual',
    singular: 'bloque completo de 60 kg',
    plural: 'bloques completos de 60 kg'
  }
};
const BANDS = [[1, 'bag1'], [2.5, 'bag25'], [4, 'bag4'], [10, 'bulk10'], [12.5, 'paca25'], [15, 'block15'], [30, 'bulk30'], [60, 'block60']];
const SETTING_RATE = {
  home: 0.32,
  event: 0.5,
  business: 0.4
};
const BEVERAGE_RATE = {
  sodas: 0.9,
  beer: 1.1,
  cocktails: 1.2,
  mixed: 1
};
const cop = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0
});
const kgText = n => `${Math.round(n * 10) / 10} kg`.replace('.', ',');
function estimate({
  people,
  setting,
  hours,
  beverages,
  location,
  cooling
}) {
  const durationFactor = hours <= 2 ? 0.82 : hours <= 4 ? 1 : hours <= 6 ? 1.15 : 1.3;
  const service = people * SETTING_RATE[setting] * BEVERAGE_RATE[beverages] * durationFactor;
  const cool = cooling === 'yes' ? people * 0.4 : 0;
  const climateRate = location === 'sun' ? 0.2 : location === 'exterior' ? 0.1 : 0;
  const climate = (service + cool) * climateRate;
  const safety = (service + cool + climate) * 0.15;
  const totalKg = Math.max(1, Math.ceil((service + cool + climate + safety) / 2.5) * 2.5);
  const key = (BANDS.find(([max]) => totalKg <= max) || BANDS[BANDS.length - 1])[1];
  const pack = FORMATS[key];
  const units = Math.max(1, Math.ceil(totalKg / pack.weight));
  return {
    service,
    cool,
    climate,
    safety,
    totalKg,
    pack,
    units,
    coveredKg: units * pack.weight,
    price: units * pack.price
  };
}
function Calculator() {
  const [people, setPeople] = React.useState(20);
  const [setting, setSetting] = React.useState('home');
  const [hours, setHours] = React.useState(4);
  const [beverages, setBeverages] = React.useState('mixed');
  const [location, setLocation] = React.useState('interior');
  const [cooling, setCooling] = React.useState('no');
  const r = estimate({
    people,
    setting,
    hours,
    beverages,
    location,
    cooling
  });
  const settingLabel = {
    home: 'Hogares y reuniones',
    event: 'Eventos',
    business: 'Empresas'
  }[setting];
  const message = `Hola, quiero cotizar hielo. ${settingLabel}. Personas: ${people}. Duración: ${hours} horas. Estimado: ${kgText(r.totalKg)}. Presentación sugerida: ${r.units} ${r.units === 1 ? r.pack.singular : r.pack.plural}.`;
  const chips = (value, set, options) => options.map(([v, l]) => /*#__PURE__*/React.createElement(ChoiceChip, {
    key: v,
    selected: value === v,
    onClick: () => set(v)
  }, l));
  return /*#__PURE__*/React.createElement("section", {
    id: "calculadora",
    style: {
      background: 'var(--ice)',
      paddingBlock: 112
    }
  }, /*#__PURE__*/React.createElement(Shell, null, /*#__PURE__*/React.createElement(SectionIntro, {
    eyebrow: "Calcula tu pedido",
    title: "Calcula cu\xE1nto hielo puedes necesitar.",
    description: "Cu\xE9ntanos para qu\xE9 lo necesitas, cu\xE1ntas personas asistir\xE1n, cu\xE1nto durar\xE1 la actividad y qu\xE9 tipo de bebidas vas a manejar."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1.04fr) minmax(370px,0.96fr)',
      gap: 20,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: e => e.preventDefault(),
    style: {
      padding: 'clamp(26px,4vw,46px)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      background: 'var(--surface-raised)',
      boxShadow: 'var(--shadow-soft)'
    }
  }, /*#__PURE__*/React.createElement(ChoiceGroup, {
    legend: "\xBFPara qu\xE9 necesitas hielo?"
  }, chips(setting, setSetting, [['home', 'Hogares y reuniones'], ['event', 'Eventos'], ['business', 'Empresas']])), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 27
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      color: 'var(--brand-deep)',
      fontSize: 15,
      fontWeight: 700
    }
  }, "\xBFCu\xE1ntas personas?"), /*#__PURE__*/React.createElement(Stepper, {
    value: people,
    onChange: setPeople,
    label: "Cantidad de personas"
  })), /*#__PURE__*/React.createElement(RangeField, {
    value: Math.min(people, 500),
    min: 1,
    max: 500,
    onChange: setPeople,
    hint: "Puedes escribir una cantidad exacta entre 1 y 10.000 personas."
  })), /*#__PURE__*/React.createElement(SelectField, {
    label: "\xBFCu\xE1nto durar\xE1 la actividad?",
    value: String(hours),
    onChange: e => setHours(Number(e.target.value)),
    options: [{
      value: '2',
      label: 'Hasta 2 horas'
    }, {
      value: '4',
      label: '3 a 4 horas'
    }, {
      value: '6',
      label: '5 a 6 horas'
    }, {
      value: '8',
      label: 'Más de 6 horas'
    }],
    style: {
      marginBottom: 24
    }
  }), /*#__PURE__*/React.createElement(ChoiceGroup, {
    legend: "\xBFQu\xE9 bebidas vas a manejar?"
  }, chips(beverages, setBeverages, [['sodas', 'Gaseosas'], ['beer', 'Cervezas'], ['cocktails', 'Cócteles'], ['mixed', 'Mixto']])), /*#__PURE__*/React.createElement(ChoiceGroup, {
    legend: "\xBFD\xF3nde ser\xE1?"
  }, chips(location, setLocation, [['interior', 'Interior'], ['exterior', 'Exterior'], ['sun', 'Al sol']])), /*#__PURE__*/React.createElement(ChoiceGroup, {
    legend: "\xBFNecesitas enfriar botellas?"
  }, chips(cooling, setCooling, [['yes', 'Sí'], ['no', 'No']])), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    wide: true,
    type: "submit"
  }, "Actualizar estimaci\xF3n"), /*#__PURE__*/React.createElement("p", {
    role: "status",
    "aria-live": "polite",
    style: {
      minHeight: 18,
      margin: '12px 0 0',
      color: 'var(--brand-deep)',
      fontSize: 12
    }
  }, "Estimaci\xF3n actualizada para ", people, " personas.")), /*#__PURE__*/React.createElement("aside", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 16
    },
    "aria-live": "polite",
    "aria-atomic": "true"
  }, /*#__PURE__*/React.createElement(EstimateCard, {
    kg: kgText(r.totalKg).replace(' kg', ''),
    summary: "Una referencia inicial para organizar tu pedido.",
    breakdown: [{
      label: 'Servir bebidas',
      value: kgText(r.service)
    }, {
      label: 'Enfriar botellas',
      value: kgText(r.cool)
    }, {
      label: 'Clima',
      value: kgText(r.climate)
    }, {
      label: 'Margen de seguridad',
      value: kgText(r.safety)
    }]
  }), /*#__PURE__*/React.createElement(PackageCard, {
    title: r.pack.label,
    total: cop.format(r.price),
    lines: [{
      name: `${r.units} ${r.units === 1 ? r.pack.singular : r.pack.plural}`,
      detail: r.pack.detail,
      value: r.units
    }],
    coverage: `Cubre ${kgText(r.coveredKg)} de los ${kgText(r.totalKg)} estimados.`,
    note: "Cobertura, transporte, disponibilidad y valor final se confirman seg\xFAn la ubicaci\xF3n y el pedido."
  }, /*#__PURE__*/React.createElement(WhatsAppQuoteLink, {
    wide: true,
    message: message
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "quiet",
    wide: true,
    as: "a",
    href: "#calculadora",
    style: {
      marginTop: 8
    }
  }, "Ajustar c\xE1lculo"))), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: '65ch',
      margin: '15px 6px 0',
      color: 'var(--muted-soft)',
      fontSize: 11,
      lineHeight: 1.5
    }
  }, "Esta calculadora ofrece una cantidad aproximada. El consumo puede variar seg\xFAn la temperatura, la duraci\xF3n, el almacenamiento, el tipo de bebidas y la forma de utilizaci\xF3n.")))));
}
Object.assign(window, {
  Calculator,
  estimate,
  FORMATS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/monacua-info/Calculator.jsx", error: String((e && e.message) || e) }); }

// ui_kits/monacua-info/Catalog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  SectionIntro,
  Eyebrow,
  ProductCard,
  CatalogTable,
  TextLink
} = window.MonacuaIceDesignSystem_756ee1;
const PRODUCTS = [{
  image: A + 'producto-1kg.png',
  imageAlt: 'Bolsa de hielo Hielos Claritas de 1 kg llena de cubos de hielo',
  imageWidth: '78%',
  label: 'Bolsa de 1 kg',
  title: 'Práctica para momentos cotidianos.',
  description: 'Una presentación cómoda para consumo personal, reuniones pequeñas o para complementar el hielo que ya tienes.',
  idealFor: 'Hogares, paseos y reuniones pequeñas.',
  price: '$2.500'
}, {
  image: A + 'producto-2-5kg.png',
  imageAlt: 'Bolsa de hielo Hielos Claritas de 2,5 kg llena de cubos de hielo',
  imageWidth: '88%',
  label: 'Bolsa de 2,5 kg',
  title: 'El equilibrio entre comodidad y cantidad.',
  description: 'Fácil de almacenar, manipular y distribuir. Ideal cuando necesitas una cantidad moderada sin ocupar demasiado espacio.',
  idealFor: 'Hogares, cafeterías, reuniones y pequeños negocios.',
  price: '$5.000'
}, {
  image: A + 'producto-4kg.png',
  imageAlt: 'Bolsa de hielo Hielos Claritas de 4 kg llena de hielo',
  imageWidth: '100%',
  label: 'Bolsa de 4 kg',
  title: 'Más hielo para compartir.',
  description: 'Una presentación de mayor capacidad para celebraciones, establecimientos y actividades que requieren más disponibilidad.',
  idealFor: 'Fiestas, restaurantes, bares, cafeterías y comercios.',
  price: '$7.000'
}];
const CATALOG_ROWS = [['Paca', '10 bolsas de 1 kg', '10 kg', '$22.000'], ['Paca', '5 bolsas de 2,5 kg', '12,5 kg', '$22.000'], ['Bulto', 'Presentación individual', '10 kg', '$18.000'], ['Bulto', 'Presentación individual', '30 kg', '$45.000'], ['Bloque cuarto', 'Presentación individual', '15 kg', '$15.000'], ['Bloque medio', 'Presentación individual', '30 kg', '$28.000'], ['Bloque completo', 'Presentación individual', '60 kg', '$50.000']];
function Products() {
  return /*#__PURE__*/React.createElement(Shell, {
    style: {
      paddingBlock: 112
    }
  }, /*#__PURE__*/React.createElement("section", {
    id: "productos"
  }, /*#__PURE__*/React.createElement(SectionIntro, {
    eyebrow: "Presentaciones",
    title: "Una presentaci\xF3n para cada necesidad.",
    description: "Desde pedidos peque\xF1os hasta abastecimiento comercial, encuentra el formato que mejor se adapta a tu consumo."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      isolation: 'isolate',
      display: 'grid',
      gridTemplateColumns: 'repeat(3, minmax(0,1fr))',
      gap: 'clamp(28px,4.6vw,68px)',
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      zIndex: 0,
      inset: '0 0 auto',
      height: 'clamp(410px,42vw,560px)',
      pointerEvents: 'none',
      background: `linear-gradient(180deg, rgba(2,13,29,0.34) 0%, rgba(2,13,29,0.12) 52%, rgba(2,13,29,0.42) 100%), url(${A}hero-monacua-fondo-v2.png) center 58% / cover`
    }
  }), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      zIndex: 2,
      top: 'clamp(410px,42vw,560px)',
      right: 0,
      left: 0,
      borderTop: '1px solid rgba(255,255,255,0.78)',
      pointerEvents: 'none'
    }
  }), PRODUCTS.map(p => /*#__PURE__*/React.createElement(ProductCard, _extends({
    key: p.label
  }, p, {
    figureHeight: "clamp(410px,42vw,560px)",
    style: {
      zIndex: 1
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) minmax(260px,0.64fr)',
      gap: 50,
      alignItems: 'center',
      marginTop: 92,
      padding: 'clamp(28px,5vw,58px)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      background: 'var(--brand-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 560
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Formatos de mayor volumen"), /*#__PURE__*/React.createElement("h3", {
    style: {
      maxWidth: '16ch',
      margin: '0 0 15px',
      color: 'var(--brand-deep)',
      fontSize: 'clamp(30px,3.5vw,46px)',
      fontWeight: 700,
      letterSpacing: '-0.055em',
      lineHeight: 1.02
    }
  }, "Soluciones para eventos y empresas."), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: '48ch',
      margin: '0 0 17px',
      color: 'var(--muted)',
      fontSize: 15,
      lineHeight: 1.6
    }
  }, "Tambi\xE9n contamos con presentaciones de mayor capacidad para operaciones comerciales, conservaci\xF3n de productos y abastecimiento frecuente."), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: '48ch',
      margin: '0 0 24px',
      color: 'var(--brand-deep)',
      fontSize: 14,
      lineHeight: 1.55
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      fontWeight: 800
    }
  }, "Consulta por:"), " Bultos de hielo, bloques de hielo, pedidos recurrentes y abastecimiento empresarial."), /*#__PURE__*/React.createElement(TextLink, {
    href: "#empresas"
  }, "Consultar disponibilidad")), /*#__PURE__*/React.createElement("figure", {
    style: {
      display: 'grid',
      minHeight: 360,
      margin: 0,
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: A + 'producto-30kg.png',
    alt: "Bulto de hielo Hielos Claritas de 30 kg",
    style: {
      width: 'min(100%, 390px)',
      maxHeight: 470,
      objectFit: 'contain'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 88
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'end',
      justifyContent: 'space-between',
      gap: 32,
      marginBottom: 26
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Cat\xE1logo"), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      color: 'var(--brand-deep)',
      fontSize: 'clamp(26px,3vw,38px)',
      fontWeight: 700,
      letterSpacing: '-0.04em',
      lineHeight: 1.04
    }
  }, "Formatos y valores de referencia.")), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 360,
      margin: 0,
      color: 'var(--muted)',
      fontSize: 13,
      lineHeight: 1.5
    }
  }, "Confirma disponibilidad, transporte y valor final seg\xFAn la ubicaci\xF3n y las condiciones del pedido.")), /*#__PURE__*/React.createElement(CatalogTable, {
    rows: CATALOG_ROWS,
    caption: "Formatos de hielo y precios de referencia"
  }))));
}
Object.assign(window, {
  Products,
  CATALOG_ROWS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/monacua-info/Catalog.jsx", error: String((e && e.message) || e) }); }

// ui_kits/monacua-info/Chrome.jsx
try { (() => {
const {
  Button
} = window.MonacuaIceDesignSystem_756ee1;
const A = '../../assets/';
const NAV = [['#productos', 'Presentaciones'], ['#calculadora', 'Calcula tu pedido'], ['#empresas', 'Para empresas'], ['#preguntas', 'Preguntas frecuentes']];
const WA = 'https://wa.me/573102682677?text=' + encodeURIComponent('Hola, quiero cotizar hielo');
function Shell({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 'min(1200px, calc(100% - 48px))',
      marginInline: 'auto',
      ...style
    }
  }, children);
}
function SiteHeader() {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      minHeight: 76,
      borderBottom: '1px solid var(--header-border)',
      background: 'var(--header-bg)',
      backdropFilter: 'blur(18px)'
    }
  }, /*#__PURE__*/React.createElement(Shell, {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 28,
      minHeight: 76
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#inicio",
    style: {
      display: 'inline-flex',
      alignItems: 'flex-end',
      gap: 8,
      flex: 'none',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: A + 'monacua-wordmark.png',
    alt: "Monacua",
    style: {
      width: 142,
      height: 'auto'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      paddingBottom: 3,
      color: 'var(--brand-primary)',
      fontSize: 10,
      fontWeight: 800,
      letterSpacing: '0.14em'
    }
  }, "ICE")), /*#__PURE__*/React.createElement("nav", {
    "aria-label": "Navegaci\xF3n principal",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 2,
      marginLeft: 'auto'
    }
  }, NAV.map(([href, label]) => /*#__PURE__*/React.createElement("a", {
    key: href,
    href: href,
    style: {
      padding: '10px 11px',
      borderRadius: 999,
      color: 'var(--muted)',
      fontSize: 12,
      fontWeight: 700,
      whiteSpace: 'nowrap',
      textDecoration: 'none',
      transition: 'color .18s ease, background .18s ease'
    },
    onMouseEnter: e => {
      e.currentTarget.style.color = 'var(--brand-deep)';
      e.currentTarget.style.background = 'var(--brand-soft)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.color = 'var(--muted)';
      e.currentTarget.style.background = 'transparent';
    }
  }, label))), /*#__PURE__*/React.createElement(Button, {
    variant: "dark",
    size: "sm",
    href: WA,
    target: "_blank",
    rel: "noopener"
  }, "Cotizar por WhatsApp")));
}
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    id: "inicio",
    style: {
      width: '100%',
      background: 'var(--hero-ground)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      minHeight: 'clamp(620px, calc(100dvh - 76px), 900px)',
      overflow: 'hidden',
      isolation: 'isolate'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: A + 'hero-monacua-fondo-v2.png',
    alt: "",
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 1,
      pointerEvents: 'none',
      background: 'linear-gradient(90deg, rgba(2,13,29,0.28) 0%, rgba(2,13,29,0.05) 54%, rgba(2,13,29,0.02) 100%), linear-gradient(180deg, rgba(2,13,29,0.02) 46%, rgba(2,13,29,0.1) 74%, rgba(2,13,29,0.58) 100%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 2,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: A + 'hero-bolsa-monacua-1kg.png',
    alt: "",
    style: {
      position: 'absolute',
      right: 'clamp(24%,27vw,34%)',
      bottom: 'clamp(12%,14vw,18%)',
      width: 'clamp(250px,27vw,390px)',
      height: 'auto',
      filter: 'drop-shadow(0 26px 22px rgba(1,12,28,0.3))',
      transform: 'rotate(-1.4deg)'
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: A + 'hero-bolsa-claritas-30kg.png',
    alt: "",
    style: {
      position: 'absolute',
      right: 'clamp(1%,3.8vw,6%)',
      bottom: 'clamp(6%,7vw,11%)',
      width: 'clamp(320px,30vw,480px)',
      height: 'auto',
      filter: 'drop-shadow(0 30px 25px rgba(1,12,28,0.34))'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      zIndex: 3,
      top: 'clamp(154px,19.5%,210px)',
      left: 'clamp(32px,5.7vw,96px)',
      width: 'min(53vw, 760px)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: A + 'monacua-wordmark.png',
    alt: "Monacua",
    style: {
      width: 'clamp(250px,26vw,410px)',
      height: 'auto',
      marginBottom: 'clamp(13px,1vw,20px)',
      filter: 'brightness(0) invert(1)'
    }
  }), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      color: 'var(--white)',
      fontSize: 'clamp(42px,5vw,76px)',
      fontWeight: 800,
      letterSpacing: '-0.07em',
      lineHeight: 0.94
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block'
    }
  }, "Dinos cu\xE1ntas"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block'
    }
  }, "personas."), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block'
    }
  }, "Nosotros ponemos el"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      color: 'var(--hero-accent)'
    }
  }, "hielo."))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      zIndex: 4,
      bottom: 'clamp(24px,4.2vw,50px)',
      left: 'clamp(32px,5.7vw,96px)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#calculadora",
    style: {
      display: 'inline-flex',
      minHeight: 48,
      alignItems: 'center',
      padding: '0 18px',
      border: '1px solid rgba(255,255,255,0.56)',
      borderRadius: 999,
      color: 'var(--white)',
      background: 'rgba(4,19,38,0.76)',
      boxShadow: '0 12px 28px rgba(1,11,24,0.24)',
      backdropFilter: 'blur(10px)',
      fontSize: 13,
      fontWeight: 800,
      textDecoration: 'none',
      transition: 'var(--transition-control)'
    },
    onMouseEnter: e => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.background = 'rgba(104,104,172,0.92)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'none';
      e.currentTarget.style.background = 'rgba(4,19,38,0.76)';
    }
  }, "Calcula tu pedido"))));
}
function ProofBand() {
  const items = [['Abastecimiento', 'Formatos para pedidos pequeños, eventos y operaciones recurrentes.'], ['Confianza', 'Información clara para elegir antes de solicitar tu pedido.'], ['Facilidad', 'Calcula una cantidad inicial en pocos pasos.'], ['Cumplimiento', 'Coordina disponibilidad, transporte y entrega directamente.']];
  return /*#__PURE__*/React.createElement(Shell, {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 24,
      paddingBlock: 28,
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)'
    }
  }, items.map(([t, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'grid',
      gap: 6,
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--brand-deep)',
      fontSize: 14
    }
  }, t), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--muted)',
      fontSize: 12,
      lineHeight: 1.5
    }
  }, d))));
}
function SiteFooter() {
  return /*#__PURE__*/React.createElement(Shell, {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 32,
      paddingBlock: '52px 62px'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("a", {
    href: "#inicio",
    style: {
      display: 'grid',
      gap: 4,
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--brand-deep)',
      fontSize: 18,
      fontWeight: 800,
      letterSpacing: '-0.04em',
      lineHeight: 1
    }
  }, "Hielos Claritas"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--brand-primary)',
      fontSize: 10,
      fontWeight: 750,
      letterSpacing: '0.08em'
    }
  }, "\xB7 Una marca de Monacua")), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 380,
      margin: '14px 0 0',
      color: 'var(--muted)',
      fontSize: 12,
      lineHeight: 1.5
    }
  }, "Soluciones de hielo para hogares, eventos, comercios y empresas.")), /*#__PURE__*/React.createElement("nav", {
    "aria-label": "Enlaces del pie de p\xE1gina",
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'flex-end',
      gap: '10px 20px',
      color: 'var(--muted)',
      fontSize: 12
    }
  }, [...NAV, [WA, 'WhatsApp']].map(([href, label]) => /*#__PURE__*/React.createElement("a", {
    key: label,
    href: href,
    style: {
      color: 'inherit',
      textDecoration: 'none'
    }
  }, label))));
}
Object.assign(window, {
  Shell,
  SiteHeader,
  Hero,
  ProofBand,
  SiteFooter,
  WA,
  A
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/monacua-info/Chrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/monacua-info/Closing.jsx
try { (() => {
const {
  SectionIntro,
  Eyebrow,
  Button,
  OperationItem,
  FaqItem
} = window.MonacuaIceDesignSystem_756ee1;
const BUSINESS = ['Restaurantes y cafeterías', 'Hoteles y alojamientos', 'Bares y discotecas', 'Supermercados y distribuidores', 'Eventos y servicios de catering', 'Pescaderías y conservación de alimentos', 'Empresas e instituciones'];
const OPERATION = [['Abastecimiento', 'Presentaciones para distintas necesidades.', 'Elige entre formatos para consumo personal, eventos, establecimientos y operaciones de mayor volumen.'], ['Facilidad', 'Orientación antes de comprar.', 'La calculadora te brinda un punto de partida para organizar mejor tu pedido.'], ['Cumplimiento', 'Coordina los detalles con claridad.', 'Antes de despachar, confirma con el equipo la cantidad, disponibilidad, transporte y condiciones del pedido.'], ['Atención directa', 'Tu configuración viaja contigo.', 'Envía los datos por WhatsApp sin tener que explicar nuevamente todo lo que necesitas.']];
const FAQ = [['¿Cuánto hielo necesito?', 'Depende del número de personas, la duración de la actividad, el tipo de bebidas, la temperatura y si lo utilizarás para servir o para enfriar. Usa la calculadora para obtener una primera estimación.'], ['¿Qué presentación me conviene?', 'Las bolsas pequeñas son prácticas para consumo inmediato y reuniones. Los formatos de mayor volumen pueden ser más convenientes para eventos, negocios, conservación y pedidos recurrentes.'], ['¿La cantidad calculada es definitiva?', 'No. Es una recomendación inicial. El equipo confirmará contigo la cantidad, disponibilidad, presentación y condiciones de entrega antes de cerrar el pedido.'], ['¿Realizan entregas?', 'Coordinamos la entrega según tu ubicación y el tamaño del pedido. La cobertura, el horario y el valor del transporte se confirman directamente.'], ['¿Atienden empresas?', 'Sí. Atendemos restaurantes, hoteles, bares, cafeterías, comercios, eventos y otros negocios que necesitan abastecimiento frecuente.'], ['¿Con cuánto tiempo debo pedir?', 'Recomendamos solicitarlo con anticipación, especialmente para eventos o pedidos de mayor volumen. La disponibilidad se confirma directamente por WhatsApp.']];
function Business() {
  return /*#__PURE__*/React.createElement(Shell, {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,0.85fr) minmax(0,1.15fr)',
      gap: 'clamp(48px,9vw,120px)',
      alignItems: 'start',
      paddingBlock: 112
    }
  }, /*#__PURE__*/React.createElement("div", {
    id: "empresas",
    style: {
      maxWidth: 520
    }
  }, /*#__PURE__*/React.createElement(SectionIntro, {
    eyebrow: "Para empresas",
    title: "Hielo para que tu operaci\xF3n no se detenga.",
    description: "Atendemos negocios que necesitan abastecimiento programado o recurrente. Te ayudamos a definir las presentaciones, cantidades y frecuencia de entrega m\xE1s convenientes para tu operaci\xF3n.",
    style: {
      marginBottom: 28
    }
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    href: 'https://wa.me/573102682677?text=' + encodeURIComponent('Hola, quiero solicitar atención empresarial'),
    target: "_blank",
    rel: "noopener"
  }, "Solicitar atenci\xF3n empresarial")), /*#__PURE__*/React.createElement("ul", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0,1fr))',
      gap: '0 28px',
      margin: 0,
      padding: 0,
      listStyle: 'none',
      borderTop: '1px solid var(--border)'
    }
  }, BUSINESS.map(b => /*#__PURE__*/React.createElement("li", {
    key: b,
    style: {
      padding: '20px 0',
      borderBottom: '1px solid var(--border)',
      color: 'var(--brand-deep)',
      fontSize: 15,
      fontWeight: 700,
      lineHeight: 1.35
    }
  }, b))));
}
function Operation() {
  return /*#__PURE__*/React.createElement(Shell, {
    style: {
      paddingBlock: 112,
      borderTop: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement(SectionIntro, {
    eyebrow: "Una compra m\xE1s clara",
    title: "M\xE1s f\xE1cil de calcular. M\xE1s sencillo de pedir.",
    style: {
      marginBottom: 44
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0,1fr))',
      gap: '0 42px'
    }
  }, OPERATION.map(([label, title, body], i) => /*#__PURE__*/React.createElement(OperationItem, {
    key: label,
    label: label,
    title: title,
    divider: i > 1
  }, body))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0,1fr))',
      gap: 24,
      marginTop: 32,
      paddingTop: 24,
      borderTop: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", {
    style: {
      display: 'block',
      marginBottom: 8,
      color: 'var(--brand-deep)',
      fontSize: 14
    }
  }, "Entregas y transporte"), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: '44ch',
      margin: 0,
      color: 'var(--muted)',
      fontSize: 13,
      lineHeight: 1.5
    }
  }, "Consulta la cobertura disponible para tu municipio, el horario y el valor del transporte antes de confirmar.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", {
    style: {
      display: 'block',
      marginBottom: 8,
      color: 'var(--brand-deep)',
      fontSize: 14
    }
  }, "Conservaci\xF3n"), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: '44ch',
      margin: 0,
      color: 'var(--muted)',
      fontSize: 13,
      lineHeight: 1.5
    }
  }, "Mant\xE9n el hielo congelado, protegido del sol y de fuentes de calor. El transporte se coordina seg\xFAn el pedido."))));
}
function Faq() {
  return /*#__PURE__*/React.createElement(Shell, {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,0.78fr) minmax(0,1.22fr)',
      gap: 'clamp(48px,9vw,120px)',
      alignItems: 'start',
      paddingBlock: 112
    }
  }, /*#__PURE__*/React.createElement("div", {
    id: "preguntas"
  }, /*#__PURE__*/React.createElement(SectionIntro, {
    eyebrow: "Preguntas frecuentes",
    title: "Lo esencial antes de pedir.",
    style: {
      marginBottom: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border)'
    }
  }, FAQ.map(([q, a]) => /*#__PURE__*/React.createElement(FaqItem, {
    key: q,
    question: q
  }, a))));
}
function FinalCta() {
  return /*#__PURE__*/React.createElement(Shell, {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 40,
      padding: 'clamp(34px,5vw,62px)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      background: 'var(--brand-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Siguiente paso"), /*#__PURE__*/React.createElement("h2", {
    style: {
      maxWidth: 620,
      margin: '0 0 15px',
      color: 'var(--brand-deep)',
      fontSize: 'clamp(38px,4.4vw,60px)',
      fontWeight: 700,
      letterSpacing: '-0.065em',
      lineHeight: 1.02
    }
  }, "Que el hielo nunca sea lo que te falte."), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 590,
      margin: 0,
      color: 'var(--muted)',
      fontSize: 16,
      lineHeight: 1.6
    }
  }, "Calcula tu pedido o habla directamente con nuestro equipo para confirmar la presentaci\xF3n, disponibilidad y entrega.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flex: 'none',
      flexWrap: 'wrap',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "light",
    href: "#calculadora"
  }, "Calcular mi pedido ", /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "\u2197")), /*#__PURE__*/React.createElement(Button, {
    variant: "outlineLight",
    href: WA,
    target: "_blank",
    rel: "noopener"
  }, "Hablar por WhatsApp")));
}
Object.assign(window, {
  Business,
  Operation,
  Faq,
  FinalCta
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/monacua-info/Closing.jsx", error: String((e && e.message) || e) }); }

__ds_ns.CatalogTable = __ds_scope.CatalogTable;

__ds_ns.FaqItem = __ds_scope.FaqItem;

__ds_ns.OperationItem = __ds_scope.OperationItem;

__ds_ns.ProductCard = __ds_scope.ProductCard;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.SectionIntro = __ds_scope.SectionIntro;

__ds_ns.TextLink = __ds_scope.TextLink;

__ds_ns.ChoiceChip = __ds_scope.ChoiceChip;

__ds_ns.ChoiceGroup = __ds_scope.ChoiceGroup;

__ds_ns.RangeField = __ds_scope.RangeField;

__ds_ns.SelectField = __ds_scope.SelectField;

__ds_ns.Stepper = __ds_scope.Stepper;

__ds_ns.EstimateCard = __ds_scope.EstimateCard;

__ds_ns.PackageCard = __ds_scope.PackageCard;

__ds_ns.WHATSAPP_PHONE = __ds_scope.WHATSAPP_PHONE;

__ds_ns.WhatsAppQuoteLink = __ds_scope.WhatsAppQuoteLink;

})();
