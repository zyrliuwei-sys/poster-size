export type PrintOrientation = 'portrait' | 'landscape';

export function get24x36Setup(
  orientation: PrintOrientation,
  ppi: number,
  bleed: number
) {
  const width = orientation === 'portrait' ? 24 : 36;
  const height = orientation === 'portrait' ? 36 : 24;
  const documentWidth = width + bleed * 2;
  const documentHeight = height + bleed * 2;
  return {
    width,
    height,
    documentWidth,
    documentHeight,
    pixelWidth: Math.ceil(documentWidth * ppi),
    pixelHeight: Math.ceil(documentHeight * ppi),
    trimPixelWidth: width * ppi,
    trimPixelHeight: height * ppi,
  };
}

export function analyze24x36Image(
  width: number,
  height: number,
  orientation: PrintOrientation
) {
  if (
    ![width, height].every(
      (value) => Number.isInteger(value) && value > 0 && value <= 100_000
    )
  )
    return null;
  const setup = get24x36Setup(orientation, 300, 0);
  const effectivePpi = Math.min(width / setup.width, height / setup.height);
  const croppedWidth = setup.width * effectivePpi;
  const croppedHeight = setup.height * effectivePpi;
  return {
    effectivePpi,
    croppedWidth: Math.floor(croppedWidth + 1e-6),
    croppedHeight: Math.floor(croppedHeight + 1e-6),
    retainedPercent: Math.min(
      100,
      ((croppedWidth * croppedHeight) / (width * height)) * 100
    ),
  };
}

export function create24x36GuideSvg(
  orientation: PrintOrientation,
  bleed: number
) {
  const setup = get24x36Setup(orientation, 300, bleed);
  const scale = 100;
  const width = setup.documentWidth * scale;
  const height = setup.documentHeight * scale;
  const inset = bleed * scale;
  const trimWidth = setup.width * scale;
  const trimHeight = setup.height * scale;
  const safeInset = 25;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${setup.documentWidth}in" height="${setup.documentHeight}in" viewBox="0 0 ${width} ${height}">
<title>24x36 print size layout guide</title>
<rect width="${width}" height="${height}" fill="#f2e0da"/>
<rect x="${inset}" y="${inset}" width="${trimWidth}" height="${trimHeight}" fill="#fffdf8" stroke="#9e4935" stroke-width="3"/>
<rect x="${inset + safeInset}" y="${inset + safeInset}" width="${trimWidth - safeInset * 2}" height="${trimHeight - safeInset * 2}" fill="none" stroke="#426a5b" stroke-width="2" stroke-dasharray="14 10"/>
<g font-family="Arial, Helvetica, sans-serif" text-anchor="middle" fill="#342d28">
<text x="${width / 2}" y="${height / 2 - 80}" font-size="120" font-weight="700">${setup.width} x ${setup.height} in</text>
<text x="${width / 2}" y="${height / 2 + 15}" font-size="36">FINISHED TRIM SIZE</text>
<text x="${width / 2}" y="${height / 2 + 105}" font-size="30">Document: ${setup.documentWidth} x ${setup.documentHeight} in</text>
<text x="${width / 2}" y="${height / 2 + 165}" font-size="30">Bleed per edge: ${bleed} in</text>
<text x="${width / 2}" y="${height / 2 + 225}" font-size="26">Dashed line: 0.25 in inside trim (example safe area)</text>
<text x="${width / 2}" y="${height - 110}" font-size="27">Remove guide marks before final printing. Confirm the printer's specifications.</text>
</g></svg>`;
}
