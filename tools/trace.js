// Vetoriza o emblema do GS Loures por camadas (amarelo, branco, escudo interior preto, monograma).
const Jimp = require("jimp");
const potrace = require("potrace");
const fs = require("fs");
const path = require("path");

const [, , input, outSvg] = process.argv;

const trace = async (img, opts) => {
  const buf = await img.getBufferAsync(Jimp.MIME_PNG);
  return new Promise((res, rej) =>
    potrace.trace(buf,{ turdSize: 60, optTolerance: 0.35, alphaMax: 1, threshold: 128, ...opts }, (e, svg) => (e ? rej(e) : res(svg)))
  );
};

const subpaths = (d) => d.match(/M[^M]+/g) || [];
const bboxArea = (sp) => {
  const n = sp.match(/-?\d+(\.\d+)?/g).map(Number);
  let xs = [], ys = [];
  for (let i = 0; i + 1 < n.length; i += 2) { xs.push(n[i]); ys.push(n[i + 1]); }
  return (Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys));
};
const getD = (svg) => (svg.match(/ d="([^"]+)"/) || [])[1] || "";

(async () => {
  const src = await Jimp.read(input);
  const W = src.bitmap.width, H = src.bitmap.height;
  const px = (x, y) => Jimp.intToRGBA(src.getPixelColor(x, y));
  const isY = ({ r, g, b }) => r > 170 && g > 120 && b < 120 && r - b > 90;
  const isW = ({ r, g, b }) => r > 190 && g > 190 && b > 190;
  const isK = ({ r, g, b }) => r + g + b < 200;

  const mask = (fn) => {
    const m = new Jimp(W, H, 0xffffffff);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (fn(x, y, px(x, y))) m.setPixelColor(0x000000ff, x, y);
    return m;
  };

  const flood = (sx, sy, ok) => {
    const seen = new Uint8Array(W * H);
    const st = [[sx, sy]];
    while (st.length) {
      const [x, y] = st.pop();
      if (x < 0 || y < 0 || x >= W || y >= H) continue;
      const i = y * W + x;
      if (seen[i] || !ok(x, y)) continue;
      seen[i] = 1;
      st.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
    return seen;
  };
  const fY = flood(150, 300, (x, y) => isY(px(x, y)));
  const fW = flood(520, 180, (x, y) => isW(px(x, y)));
  const fI = flood(380, 400, (x, y) => y >= 236 && y <= 716 && !fY[y * W + x] && !fW[y * W + x]);
  const fromSet = (s) => mask((x, y) => s[y * W + x]);
  const yellowBand = fromSet(fY);
  const whiteBand = fromSet(fW);
  const inner = fromSet(fI);
  const mono = mask((x, y, c) => fI[y * W + x] && isY(c));

  const largest = (d) => subpaths(d).sort((a, b) => bboxArea(b) - bboxArea(a))[0] || "";
  const dY = largest(getD(await trace(yellowBand, { turdSize: 400 })));
  const dW = largest(getD(await trace(whiteBand, { turdSize: 400 })));
  const dK = largest(getD(await trace(inner, { turdSize: 400 })));
  const dM = getD(await trace(mono, { turdSize: 30 }));

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="70 75 620 905" role="img" aria-label="Emblema do Grupo Sportivo de Loures">
  <g stroke="#0b0d14" stroke-width="30" stroke-linejoin="round" paint-order="stroke">
    <path d="${dY}" fill="#F7C51A"/>
    <path d="${dW}" fill="#FFFFFF"/>
  </g>
  <path d="${dY}" fill="#F7C51A"/>
  <path d="${dW}" fill="#FFFFFF"/>
  <path d="${dK}" fill="#0b0d14"/>
  <path d="${dM}" fill="#F7C51A" fill-rule="evenodd"/>
</svg>`;
  fs.writeFileSync(outSvg, svg);
  await yellowBand.writeAsync(path.join(path.dirname(outSvg), "m-yellow.png"));
  await whiteBand.writeAsync(path.join(path.dirname(outSvg), "m-white.png"));
  await inner.writeAsync(path.join(path.dirname(outSvg), "m-inner.png"));
  await mono.writeAsync(path.join(path.dirname(outSvg), "m-mono.png"));
  console.log("ok", svg.length);
})();
