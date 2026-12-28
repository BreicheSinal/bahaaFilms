// Match the uploaded filename so a replacement cover never inherits this preview.
export function coverPreview(src: string) {
  const filename = "1783805004014-Screen-Shot-2026-07-12-at-12.23.14-AM.png";
  return src.split("?")[0].endsWith(filename) ? "/football-preview.jpg" : undefined;
}
