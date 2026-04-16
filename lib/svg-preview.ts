const NONE_PATTERN = /^(none|transparent)$/i;
const CURRENT_COLOR_PATTERN = /^currentColor$/i;
const URL_PATTERN = /^url\(#.+\)$/i;

function shouldPreservePaint(value: string) {
  return (
    NONE_PATTERN.test(value) ||
    CURRENT_COLOR_PATTERN.test(value) ||
    URL_PATTERN.test(value)
  );
}

function normalizePaintAttribute(attribute: "fill" | "stroke", svgContent: string) {
  const pattern = new RegExp(`${attribute}="([^"]+)"`, "gi");

  return svgContent.replace(pattern, (_match, value: string) => {
    return shouldPreservePaint(value)
      ? `${attribute}="${value}"`
      : `${attribute}="currentColor"`;
  });
}

function normalizePaintStyle(svgContent: string) {
  return svgContent.replace(
    /(fill|stroke)\s*:\s*([^;"']+)/gi,
    (_match, property: string, value: string) => {
      return shouldPreservePaint(value.trim()) ? `${property}: ${value}` : `${property}: currentColor`;
    },
  );
}

export function normalizeSvgPreviewMarkup(svgContent: string) {
  return normalizePaintStyle(
    normalizePaintAttribute("stroke", normalizePaintAttribute("fill", svgContent)),
  );
}
