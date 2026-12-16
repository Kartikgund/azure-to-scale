/**
 * Shared SVG wrapper, gradients, arrow markers, and theme-safe helpers.
 */
export function svgWrap(inner, viewBox = '0 0 640 340') {
  return (
    '<svg viewBox="' + viewBox + '" class="w-full h-auto max-h-[395px] overflow-visible font-sans select-none" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
        '<linearGradient id="azBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#38bdf8"/>' +
          '<stop offset="100%" stop-color="#0078d4"/>' +
        '</linearGradient>' +
        '<linearGradient id="custGrad" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#818cf8"/>' +
          '<stop offset="100%" stop-color="#4f46e5"/>' +
        '</linearGradient>' +
        '<linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '<stop offset="0%" stop-color="#34d399"/>' +
          '<stop offset="100%" stop-color="#059669"/>' +
        '</linearGradient>' +
        '<marker id="arrowBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
          '<path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/>' +
        '</marker>' +
        '<marker id="arrowEmerald" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
          '<path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>' +
        '</marker>' +
        '<marker id="arrowRed" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
          '<path d="M 0 1 L 10 5 L 0 9 z" fill="#ef4444"/>' +
        '</marker>' +
      '</defs>' +
      inner +
      '<text x="632" y="334" text-anchor="end" class="svg-muted text-[8.5px] font-mono opacity-45">AZURE TO SCALE • VISUAL STUDIO</text>' +
    '</svg>'
  );
}

export function tipAttr(title, body) {
  const esc = (s) => String(s).replace(/"/g, '&quot;');
  return 'class="node-transition svg-tip-node cursor-pointer" data-tip-title="' + esc(title) + '" data-tip-body="' + esc(body) + '"';
}
