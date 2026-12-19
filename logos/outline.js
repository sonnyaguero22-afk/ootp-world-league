// The top and bottom edge of each logo, read from its 256px thumbnail, so the site can fit a row of stars to the crest's
// shape (starArc in site/index.html). build.js runs this for every logo, so a new one needs nothing extra.
// Each edge is 33 samples from the left to the right of the square, as a percent of its height; -1 where the logo is empty.
const fs = require('fs'), zlib = require('zlib');

// Alpha channel of an 8-bit palette PNG (the only kind logos/thumbs.py and logo-tools write); null for anything else.
function alpha(file) {
  const b = fs.readFileSync(file), w = b.readUInt32BE(16), h = b.readUInt32BE(20);
  if (b[24] !== 8 || b[25] !== 3 || b[28]) return null;
  let trns = Buffer.alloc(0); const idat = [];
  for (let p = 8; p < b.length;) {
    const n = b.readUInt32BE(p), t = b.toString('latin1', p + 4, p + 8), d = b.subarray(p + 8, p + 8 + n);
    if (t === 'tRNS') trns = d; else if (t === 'IDAT') idat.push(d);
    p += n + 12;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat)), px = Buffer.alloc(w * h), out = Buffer.alloc(w * h);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (w + 1)];
    for (let x = 0; x < w; x++) {
      const i = y * w + x, a = x ? px[i - 1] : 0, u = y ? px[i - w] : 0, c = x && y ? px[i - w - 1] : 0;
      const q = a + u - c, pa = Math.abs(q - a), pb = Math.abs(q - u), pc = Math.abs(q - c);
      const add = [0, a, u, (a + u) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? u : c][f];
      px[i] = raw[y * (w + 1) + 1 + x] + add;
      out[i] = px[i] < trns.length ? trns[px[i]] : 255;
    }
  }
  return { w, h, a: out };
}

function outline(file) {
  const im = alpha(file);
  if (!im) return null;
  const { w, h, a } = im, N = 33, top = [], bot = [];
  for (let k = 0; k < N; k++) {
    // The outermost solid pixel anywhere in this slice, so a thin spike is never missed.
    const x0 = Math.max(0, Math.floor((k - .5) * (w - 1) / (N - 1))), x1 = Math.min(w - 1, Math.ceil((k + .5) * (w - 1) / (N - 1)));
    let t = h, m = -1;
    for (let x = x0; x <= x1; x++) for (let y = 0; y < h; y++) if (a[y * w + x] > 100) { if (y < t) t = y; if (y > m) m = y; }
    top.push(m < 0 ? -1 : Math.round(t / h * 100)); bot.push(m < 0 ? -1 : Math.round((m + 1) / h * 100));
  }
  return [top, bot];
}
module.exports = { outline };
