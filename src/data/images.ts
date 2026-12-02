/** Builds an offline banner image (SVG data URI) so the site needs no external images. */
export const makeBanner = (label: string, from: string, to: string): string => {
  const text = label
    ? `<text x="400" y="240" font-family="Arial, sans-serif" font-size="64" font-weight="700" fill="#ffffff" text-anchor="middle">${label}</text>`
    : '';
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    `<stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>` +
    '</linearGradient></defs><rect width="800" height="450" fill="url(#g)"/>' +
    text +
    '</svg>';
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};
