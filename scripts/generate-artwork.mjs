/**
 * 記事のビジュアルを描画し、WebP で public/images/ に書き出す。
 *   pnpm images
 * 乱数の種を固定しているため、同じ画像を再生成できる。
 */
import fs from "node:fs/promises"
import { Buffer } from "node:buffer"
import path from "node:path"
import sharp from "sharp"

const width = 1920
const height = 1080

const random = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32
}

const createNoise = (seed) => {
  const next = random(seed)
  const table = Array.from({ length: 65536 }, next)
  const at = (x, y) => table[((x & 255) << 8) | (y & 255)]
  const smooth = (t) => t * t * (3 - 2 * t)
  return (x, y) => {
    const [x0, y0] = [Math.floor(x), Math.floor(y)]
    const [u, v] = [smooth(x - x0), smooth(y - y0)]
    const top = at(x0, y0) * (1 - u) + at(x0 + 1, y0) * u
    const bottom = at(x0, y0 + 1) * (1 - u) + at(x0 + 1, y0 + 1) * u
    return top * (1 - v) + bottom * v
  }
}

const mix = (a, b, t) => a.map((channel, i) => channel + (b[i] - channel) * t)
const clamp = (value) => Math.min(1, Math.max(0, value))

const paint = (pixel) => {
  const data = Buffer.alloc(width * height * 3)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      data.set(pixel(x, y).map(Math.round), (y * width + x) * 3)
    }
  }
  return sharp(data, { raw: { width, height, channels: 3 } })
}

/** 霜降り：ノイズの尾根を脂肪の筋に見立て、太い筋と細かなサシを重ねる */
const marbling = () => {
  const noise = createNoise(29)
  const ridge = (x, y) => 1 - Math.abs(noise(x, y) * 2 - 1)
  return paint((x, y) => {
    const warpX = x + 150 * noise(x / 190, y / 190 + 40)
    const warpY = y + 150 * noise(x / 190 + 80, y / 190)
    const density = 0.35 + 0.65 * noise(x / 420 + 9, y / 420 + 3)
    const thick = ridge(warpX / 210, warpY / 120) ** 14
    const middle = ridge(warpX / 74 + 31, warpY / 42 + 7) ** 11 * density
    const fine = ridge(warpX / 26 + 5, warpY / 17 + 61) ** 9 * density * 0.75
    const fat = clamp(Math.max(thick, middle, fine) * 1.5 - 0.18)
    const meat = mix([122, 16, 30], [176, 36, 48], noise(x / 95, y / 60 + 20))
    return mix(meat, [250, 232, 222], fat)
  })
}

/** 青空：天頂の濃い青から地平線の白へ、散乱光の変化を同心円で表す */
const sky = () =>
  paint((x, y) => {
    const distance = Math.hypot(x - width * 0.72, y - height * 1.25) / 1700
    const band = Math.floor(clamp(distance) * 14) / 14
    return mix([236, 245, 250], [14, 78, 160], clamp(band * 1.15 - 0.1))
  })

/** 二次元コード：位置検出用の印と点の並び。読み取れるコードではない */
const code = () => {
  const next = random(7)
  const cell = 60
  const shapes = []
  for (let y = 0; y < height / cell; y++) {
    for (let x = 0; x < width / cell; x++) {
      if (next() < 0.46) {
        shapes.push(
          `<rect x="${x * cell}" y="${y * cell}" width="${cell}" height="${cell}"/>`
        )
      }
    }
  }
  const finder = (x, y) => `
    <rect x="${x - 60}" y="${y - 60}" width="540" height="540" fill="#eef3f0"/>
    <rect x="${x}" y="${y}" width="420" height="420" fill="#0b6e54"/>
    <rect x="${x + 60}" y="${y + 60}" width="300" height="300" fill="#eef3f0"/>
    <rect x="${x + 120}" y="${y + 120}" width="180" height="180" fill="#0b6e54"/>`
  return sharp(
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <rect width="100%" height="100%" fill="#eef3f0"/>
      <g fill="#1d2724">${shapes.join("")}</g>${finder(300, 360)}${finder(1200, 360)}
    </svg>`)
  )
}

/** 群衆：多数が同じ一点を向く人の集まりを、点と視線で表す */
const crowd = () => {
  const next = random(18)
  const target = [width * 0.76, height * 0.2]
  const people = Array.from({ length: 170 }, () => {
    const [x, y] = [next() * width, height * 0.36 + next() * height * 0.64]
    const distance = Math.hypot(target[0] - x, target[1] - y)
    const looks = next() < 0.72
    const angle = looks
      ? Math.atan2(target[1] - y, target[0] - x)
      : next() * Math.PI * 2
    const length = looks ? Math.min(95, distance / 4) : 60
    const color = looks ? "#5b2a86" : "#b9adc6"
    return `<line x1="${x}" y1="${y}" x2="${x + Math.cos(angle) * length}" y2="${y + Math.sin(angle) * length}" stroke="${color}" stroke-width="5"/>
      <circle cx="${x}" cy="${y}" r="20" fill="${color}"/>`
  })
  return sharp(
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <rect width="100%" height="100%" fill="#f3eff7"/>${people.join("")}
      <circle cx="${target[0]}" cy="${target[1]}" r="54" fill="#f2a600"/>
    </svg>`)
  )
}

/** 焼酎：グラスから立ちのぼる3本の波が、果実を思わせる色の粒に変わる */
const aroma = () => {
  const next = random(4)
  const colors = ["#e0567a", "#f2a65a", "#f6d365", "#9dbf6b", "#f3b7c4"]
  const wave = (offset) => (y) =>
    width / 2 +
    offset * (1 + (900 - y) / 420) +
    Math.sin(y / 95 + offset / 40) * (24 + (900 - y) / 9)
  const waves = [-90, 0, 90].map((offset, i) => {
    const x = wave(offset)
    const points = Array.from({ length: 52 }, (_, step) => {
      const y = 800 - step * 8
      return `${x(y).toFixed(1)},${y}`
    })
    const grains = Array.from({ length: 70 }, () => {
      const rise = next()
      const y = 440 - rise * 460
      const spread = 40 + rise * 420
      const cx = x(y) + (next() - 0.5) * spread
      return `<circle cx="${cx.toFixed(1)}" cy="${y.toFixed(1)}" r="${(8 + next() * 26).toFixed(1)}" fill="${colors[Math.floor(next() * colors.length)]}" fill-opacity="0.88"/>`
    })
    return `<polyline points="${points.join(" ")}" fill="none" stroke="${["#d98a4a", "#f7ead9", "#d98a4a"][i]}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>${grains.join("")}`
  })
  return sharp(
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <rect width="100%" height="100%" fill="#5c2a08"/>${waves.join("")}
      <path d="M730 800 L775 1010 H1145 L1190 800 Z" fill="#f7ead9"/>
      <path d="M744 866 L775 1010 H1145 L1176 866 Z" fill="#e9b872"/>
    </svg>`)
  )
}

const artworks = {
  www: marbling,
  "blue-sky": sky,
  "qr-code": code,
  "looking-up": crowd,
  shochu: aroma,
}

await Promise.all(
  Object.entries(artworks).map(async ([name, draw]) => {
    const directory = path.join(import.meta.dirname, "../public/images", name)
    await fs.mkdir(directory, { recursive: true })
    const master = await draw().png().toBuffer()
    await sharp(master)
      .webp({ quality: 72 })
      .toFile(path.join(directory, "hero.webp"))
    await sharp(master)
      .resize(800)
      .webp({ quality: 74 })
      .toFile(path.join(directory, "thumbnail.webp"))
  })
)
