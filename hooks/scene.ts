// A quiet, elegant Christmas backdrop: deep evergreen (or warm ivory by day),
// soft champagne-gold bokeh, fine slow snow, a far line of firs, a hairline wire
// of tiny lights across the top, and two fir branches with gold lights and a few
// glass baubles framing the corners.

const W = 1600
const H = 1000

let seed = 1225
const rand = (): number => {
  seed = (seed * 16807) % 2147483647
  return (seed - 1) / 2147483646
}
const n1 = (n: number): string => n.toFixed(1)
const range = (a: number, b: number): number => a + rand() * (b - a)

// [light, dark] for every color that changes with the mode.
const PAL: Record<string, readonly [string, string]> = {
  skyTop: ['#f5f0e6', '#050f0b'],
  skyMid: ['#ece4d4', '#0a1d15'],
  skyBot: ['#e0d6c0', '#133024'],
  farPine: ['#d3cab5', '#0b2218'],
  hill: ['#e8e0cf', '#173626'],
  hillFront: ['#f1ebdd', '#1c3f2d'],
  flake: ['#c4b79b', '#f3eedf'],
  needleA: ['#56755f', '#1d4a34'],
  needleB: ['#7a9680', '#2d6048'],
}

const paletteCss = (): string => {
  const rules = (i: 0 | 1): string =>
    Object.entries(PAL)
      .map(([k, v]) => `.f-${k}{fill:${v[i]}}.t-${k}{stroke:${v[i]}}.g-${k}{stop-color:${v[i]}}`)
      .join('')

  return `${rules(0)}.dk{opacity:0}.lt{opacity:1}.bk{opacity:0.55}@media (prefers-color-scheme: dark){${rules(1)}.dk{opacity:1}.lt{opacity:0}.bk{opacity:1}}`
}

const CSS = `${paletteCss()}
.x-fall{animation:x-fall linear infinite}
.x-sway{animation:x-sway ease-in-out infinite alternate}
.x-tw{animation:x-tw ease-in-out infinite alternate}
.x-hang{animation:x-hang ease-in-out infinite alternate}
.x-glow{animation:x-glow ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}
.x-flick{animation:x-flick ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center bottom}
@keyframes x-fall{from{transform:translateY(-1000px)}to{transform:translateY(1000px)}}
@keyframes x-sway{from{transform:translateX(-10px)}to{transform:translateX(10px)}}
@keyframes x-tw{from{opacity:1}to{opacity:0.4}}
@keyframes x-glow{from{transform:scale(1);opacity:1}to{transform:scale(0.93);opacity:0.8}}
@keyframes x-flick{from{transform:scale(1,1) skewX(-3deg)}to{transform:scale(0.92,1.08) skewX(3deg)}}
@keyframes x-hang{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}`

const GOLD = '#d9bd78'
const GOLD_SOFT = '#f3dca0'

// ---- sky: bokeh and sparkles -------------------------------------------------

const bokeh = Array.from({ length: 30 }, () => {
  const d = n1(range(6, 14))
  const dl = n1(-range(0, 10))
  const y = range(120, H + 40)

  const fill = rand() < 0.38 ? 'url(#bkr)' : 'url(#bk)'

  return `<circle class="x-tw" style="animation-duration:${d}s;animation-delay:${dl}s" cx="${Math.round(rand() * W)}" cy="${Math.round(y)}" r="${Math.round(range(22, 78))}" fill="${fill}" opacity="${n1(range(0.4, 0.95))}"/>`
}).join('')

const STAR_RAYS = 'M0 -64Q3 -6 64 0Q3 6 0 64Q-3 6 -64 0Q-3 -6 0 -64Z'
const bigStar = `<g class="x-glow" style="animation-duration:6s"><circle cx="300" cy="170" r="150" fill="url(#bk)"/><path transform="translate(300 170)" d="${STAR_RAYS}" fill="${GOLD_SOFT}" opacity="0.9"/><path transform="translate(300 170) rotate(45) scale(0.6)" d="${STAR_RAYS}" fill="${GOLD_SOFT}" opacity="0.7"/><circle cx="300" cy="170" r="4" fill="#fff"/></g>`

const sparkles = Array.from({ length: 12 }, () => {
  const d = n1(range(4, 8))
  const dl = n1(-range(0, 6))

  return `<g class="x-tw" style="animation-duration:${d}s;animation-delay:${dl}s"><path transform="translate(${Math.round(range(60, W - 60))} ${Math.round(range(60, 560))}) scale(${n1(range(0.45, 0.95))})" d="M0 -9Q0.8 -0.8 9 0Q0.8 0.8 0 9Q-0.8 0.8 -9 0Q-0.8 -0.8 0 -9Z" fill="${GOLD_SOFT}"/></g>`
}).join('')

// ---- far firs ---------------------------------------------------------------

const fir = (x: number, y: number, h: number): string => {
  const w = h * 0.42
  const p = (dx: number, f: number): string => `${n1(x + dx)} ${n1(y - h * f)}`

  return `M${p(0, 1)}L${p(w * 0.3, 0.64)}L${p(w * 0.14, 0.64)}L${p(w * 0.42, 0.34)}L${p(w * 0.2, 0.34)}L${p(w * 0.5, 0)}L${p(-w * 0.5, 0)}L${p(-w * 0.2, 0.34)}L${p(-w * 0.42, 0.34)}L${p(-w * 0.14, 0.64)}L${p(-w * 0.3, 0.64)}Z`
}

const forest = Array.from({ length: 38 }, (_, i) => fir((i + 0.5) * (W / 38) + range(-16, 16), 905, range(70, 165))).join('')

// ---- snow -------------------------------------------------------------------

const flakes = (count: number, rMin: number, rMax: number, dMin: number, dMax: number, oMin: number, oMax: number): string =>
  Array.from({ length: count }, () => {
    const d = range(dMin, dMax)

    return `<g class="x-fall" style="animation-duration:${n1(d)}s;animation-delay:${n1(-rand() * d)}s"><circle class="x-sway f-flake" style="animation-duration:${n1(range(4, 9))}s;animation-delay:${n1(-range(0, 6))}s" cx="${Math.round(rand() * W)}" cy="${Math.round(rand() * H)}" r="${n1(range(rMin, rMax))}" opacity="${n1(range(oMin, oMax))}"/></g>`
  }).join('')

// ---- fir branch -------------------------------------------------------------

type Pt = readonly [number, number]

const quad = (a: Pt, c: Pt, b: Pt, t: number): Pt => [
  (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t ** 2 * b[0],
  (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t ** 2 * b[1],
]

const branch = (a: Pt, c: Pt, b: Pt, withBaubles: boolean): string => {
  const needles: [string, string] = ['', '']
  const steps = 46

  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const [x, y] = quad(a, c, b, t)
    const [x2, y2] = quad(a, c, b, Math.min(1, t + 0.01))
    const ang = Math.atan2(y2 - y, x2 - x)
    const len = 40 - 28 * t

    for (const side of [-1, 1]) {
      for (const [k, spread] of [[0, 0.95], [1, 0.55]] as const) {
        const a2 = ang + side * (spread + range(-0.12, 0.12))
        const l = len * (k === 0 ? 1 : 0.7) * range(0.85, 1.1)

        needles[k] += `M${n1(x)} ${n1(y)}L${n1(x + Math.cos(a2) * l)} ${n1(y + Math.sin(a2) * l)}`
      }
    }
  }

  const stem = `<path d="M${a[0]} ${a[1]}Q${c[0]} ${c[1]} ${b[0]} ${b[1]}" fill="none" stroke="#4a3624" stroke-width="3.2" stroke-linecap="round"/>`
  const lights = Array.from({ length: 11 }, (_, i) => {
    const [x, y] = quad(a, c, b, 0.06 + i * 0.085)
    const px = x + range(-12, 12)
    const py = y + range(8, 26)
    const dur = n1(range(3.5, 7))

    return `<g class="x-tw" style="animation-duration:${dur}s;animation-delay:${n1(-range(0, 5))}s"><circle cx="${n1(px)}" cy="${n1(py)}" r="9" fill="${GOLD_SOFT}" opacity="0.22"/><circle cx="${n1(px)}" cy="${n1(py)}" r="2.3" fill="${GOLD_SOFT}"/></g>`
  }).join('')
  const berries = Array.from({ length: 6 }, (_, i) => {
    const [x, y] = quad(a, c, b, 0.18 + i * 0.13)

    return `<circle cx="${n1(x + range(-8, 8))}" cy="${n1(y + range(6, 18))}" r="3" fill="#8c1f30"/>`
  }).join('')
  const bauble = (t: number, drop: number, fill: string, r: number): string => {
    const [x, y] = quad(a, c, b, t)

    return `<g class="x-hang" style="transform-origin:${n1(x)}px ${n1(y)}px;animation-duration:${n1(range(4.5, 7))}s"><path d="M${n1(x)} ${n1(y)}V${n1(y + drop)}" stroke="${GOLD}" stroke-width="1"/><rect x="${n1(x - 3.5)}" y="${n1(y + drop)}" width="7" height="5" rx="1.2" fill="${GOLD}"/><circle cx="${n1(x)}" cy="${n1(y + drop + 5 + r)}" r="${r}" fill="${fill}"/><ellipse cx="${n1(x - r * 0.35)}" cy="${n1(y + drop + 5 + r * 0.6)}" rx="${n1(r * 0.22)}" ry="${n1(r * 0.4)}" fill="#ffffff" opacity="0.4" transform="rotate(-25 ${n1(x - r * 0.35)} ${n1(y + drop + 5 + r * 0.6)})"/></g>`
  }

  return `${stem}<path class="t-needleA" d="${needles[0]}" stroke-width="1.7" stroke-linecap="round" fill="none"/><path class="t-needleB" d="${needles[1]}" stroke-width="1.4" stroke-linecap="round" fill="none"/>${berries}${lights}${withBaubles ? bauble(0.3, 40, '#a5222f', 14) + bauble(0.5, 62, '#d9bd78', 11.5) + bauble(0.7, 36, '#c8333f', 10) + bauble(0.88, 26, '#efe6cf', 8) : ''}`
}

const BOX = 'viewBox="0 0 520 340" overflow="visible"'

const topRight = `<svg x="52%" y="0" width="48%" height="48%" ${BOX} preserveAspectRatio="xMaxYMin meet">${branch([540, 6], [330, 60], [60, 230], true)}</svg>`


// ---- shared small pieces ----------------------------------------------------

const RED = '#a5222f'
const RED_BRIGHT = '#c8333f'

const bow = (x: number, y: number, k: number): string =>
  `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-2 2L-10 24L-4 20L0 27Z" fill="#7d1822"/><path d="M2 2L10 24L4 20L0 27Z" fill="#8f1b27"/><path d="M0 0Q-12 -12 -16 -2Q-14 8 0 0Z" fill="${RED}"/><path d="M0 0Q12 -12 16 -2Q14 8 0 0Z" fill="${RED_BRIGHT}"/><circle r="3.2" fill="#7d1822"/></g>`

const star5 = (cx: number, cy: number, R: number, r: number): string => {
  let d = ''
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rr = i % 2 === 0 ? R : r
    d += `${i === 0 ? 'M' : 'L'}${n1(cx + Math.cos(a) * rr)} ${n1(cy + Math.sin(a) * rr)}`
  }

  return `${d}Z`
}

// ---- needles: the texture of a real fir, shared by the tree and the sprig ----

const needleSet = (a: Pt, c: Pt, b: Pt, len0: number, steps: number): string => {
  let dA = ''
  let dB = ''

  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const [x, y] = quad(a, c, b, t)
    const [x2, y2] = quad(a, c, b, Math.min(1, t + 0.02))
    const ang = Math.atan2(y2 - y, x2 - x)
    const len = len0 * (1 - 0.55 * t)

    for (const side of [-1, 1]) {
      const a2 = ang + side * (0.85 + range(-0.2, 0.2))
      const l = len * range(0.8, 1.15)
      const seg = `M${Math.round(x)} ${Math.round(y)}L${Math.round(x + Math.cos(a2) * l)} ${Math.round(y + Math.sin(a2) * l)}`

      if ((i + (side > 0 ? 1 : 0)) % 2 === 0) {
        dA += seg
      } else {
        dB += seg
      }
    }
  }

  return `<path class="t-needleA" d="${dA}" stroke-width="2.1" stroke-linecap="round" fill="none"/><path class="t-needleB" d="${dB}" stroke-width="1.8" stroke-linecap="round" fill="none"/>`
}

// ---- the tree (bottom right): a slender, natural fir ------------------------

const treeBranches = (() => {
  const levels = 11
  let out = ''
  let lights = ''
  let baubles = ''
  const muted = ['#8c1f30', '#d9bd78', '#e7e0cf', '#8c1f30', '#d9bd78', '#a5222f', '#e7e0cf', '#d9bd78']
  let bi = 0

  for (let k = 0; k < levels; k++) {
    const t = k / (levels - 1)
    const y0 = 88 + t * 318
    const reach = 24 + t * 112

    for (const side of [-1, 1]) {
      const a: Pt = [150 + side * 3, y0]
      const b: Pt = [150 + side * reach * range(0.94, 1.04), y0 + 20 + t * 14 + range(-3, 6)]
      const c: Pt = [150 + side * reach * 0.55, y0 + range(-8, 0)]
      const steps = Math.round(reach / 6) + 4

      out += `<path d="M${a[0]} ${a[1]}Q${c[0]} ${c[1]} ${b[0]} ${b[1]}" fill="none" stroke="#3d2c1c" stroke-width="2.4" stroke-linecap="round"/>${needleSet(a, c, b, 17 + 11 * t, steps)}`

      for (const u of [0.45, 0.8]) {
        const [x, y] = quad(a, c, b, u)

        lights += `<circle cx="${Math.round(x + range(-6, 6))}" cy="${Math.round(y + range(6, 15))}" r="5.5" fill="${GOLD_SOFT}" opacity="0.2"/><circle cx="${Math.round(x + range(-6, 6))}" cy="${Math.round(y + range(6, 15))}" r="1.7" fill="${GOLD_SOFT}"/>`
      }

      if (k >= 2 && (k + (side > 0 ? 1 : 0)) % 2 === 0 && bi < muted.length) {
        const [x, y] = quad(a, c, b, 0.86)
        const r = 5.5 + (bi % 3) * 0.7
        const col = muted[bi] ?? GOLD
        bi += 1

        baubles += `<g class="x-hang" style="transform-origin:${Math.round(x)}px ${Math.round(y)}px;animation-duration:${n1(range(5, 8))}s"><path d="M${Math.round(x)} ${Math.round(y)}V${Math.round(y + 9)}" stroke="${GOLD}" stroke-width="0.9"/><rect x="${Math.round(x) - 2.5}" y="${Math.round(y + 9)}" width="5" height="3.4" rx="0.8" fill="${GOLD}"/><circle cx="${Math.round(x)}" cy="${Math.round(y + 12.4 + r)}" r="${n1(r)}" fill="${col}"/><circle cx="${n1(x - r * 0.3)}" cy="${n1(y + 12.4 + r * 0.7)}" r="${n1(r * 0.24)}" fill="#fff" opacity="0.5"/></g>`
      }
    }
  }

  return { out, lights, baubles }
})()

const tree = `<svg x="62%" y="40%" width="38%" height="60%" viewBox="0 0 300 440" preserveAspectRatio="xMaxYMax meet" overflow="visible">
<ellipse class="x-tw" style="animation-duration:7s" cx="150" cy="430" rx="165" ry="18" fill="${GOLD}" opacity="0.16"/>
<ellipse cx="150" cy="432" rx="120" ry="7" fill="#000" opacity="0.22"/>
<g class="x-glow" style="animation-duration:5s"><circle cx="150" cy="50" r="46" fill="url(#bk)"/></g>
<rect x="143" y="400" width="14" height="30" fill="#3d2c1c"/>
<path d="M150 66Q171 210 268 416L32 416Q129 210 150 66Z" fill="#0f2c1f" opacity="0.94"/>
${treeBranches.out}
${needleSet([150, 92], [153, 72], [150, 50], 11, 6)}
<g class="x-tw" style="animation-duration:6s">${treeBranches.lights}</g>
${treeBranches.baubles}
<g class="x-glow" style="animation-duration:4.5s"><path d="${star5(150, 44, 14, 5.6)}" fill="${GOLD_SOFT}" stroke="${GOLD}" stroke-width="1.2" stroke-linejoin="round"/></g>
</svg>`

// ---- candlesticks and a fir sprig (bottom left) -----------------------------

const BRASS = '#b99a52'
const BRASS_DARK = '#7d6428'

const taper = (x: number, stemTop: number, h: number, delay: number): string => {
  const top = stemTop - 2 - h

  return `<g>
<ellipse cx="${x}" cy="229" rx="23" ry="5" fill="${BRASS_DARK}"/>
<path d="M${x - 23} 229Q${x - 18} 220 ${x - 8} 217H${x + 8}Q${x + 18} 220 ${x + 23} 229Z" fill="${BRASS}"/>
<rect x="${x - 3}" y="${stemTop}" width="6" height="${217 - stemTop}" fill="${BRASS}"/>
<circle cx="${x}" cy="${Math.round((217 + stemTop) / 2)}" r="6.5" fill="${BRASS}"/><circle cx="${x}" cy="${stemTop + 14}" r="4.6" fill="${BRASS}"/>
<path d="M${x - 1.2} ${stemTop}V217" stroke="#f0dca0" stroke-width="1.1" opacity="0.6"/>
<ellipse cx="${x}" cy="${stemTop}" rx="12" ry="3.6" fill="${BRASS}"/><ellipse cx="${x}" cy="${stemTop - 1}" rx="10" ry="2.4" fill="#d9c27c"/>
<path d="M${x - 4.6} ${stemTop - 2}L${x - 4} ${top}H${x + 4}L${x + 4.6} ${stemTop - 2}Z" fill="#efe6d0"/>
<path d="M${x + 1.4} ${stemTop - 2}L${x + 1.4} ${top}H${x + 4}L${x + 4.6} ${stemTop - 2}Z" fill="#cdbf9c" opacity="0.6"/>
<ellipse cx="${x}" cy="${top}" rx="4" ry="1.6" fill="#f6efdc"/>
<path d="M${x} ${top - 1}V${top - 5}" stroke="#3a2a1c" stroke-width="1.2"/>
<ellipse cx="${x}" cy="${top - 16}" rx="52" ry="52" fill="url(#bk)" class="x-tw" style="animation-duration:${n1(3.4 + delay)}s;animation-delay:-${delay}s"/>
<g class="x-flick" style="animation-duration:${n1(1.7 + delay * 0.3)}s;animation-delay:-${delay}s"><path d="M${x} ${top - 3}Q${x + 6} ${top - 11} ${x} ${top - 25}Q${x - 6} ${top - 11} ${x} ${top - 3}Z" fill="#ffd27a"/><path d="M${x} ${top - 6}Q${x + 2.6} ${top - 11} ${x} ${top - 17}Q${x - 2.6} ${top - 11} ${x} ${top - 6}Z" fill="#fff4d6"/></g>
</g>`
}

const cone = (x: number, y: number, rot: number): string => {
  const rows = [-9, -4, 1, 6, 11]
    .map(r => `<path d="M-${9 - Math.abs(r) * 0.3} ${r}Q0 ${r + 4} ${9 - Math.abs(r) * 0.3} ${r}" stroke="#9a7a4c" stroke-width="1.3" fill="none"/>`)
    .join('')

  return `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="9.5" ry="14" fill="#5c3f26"/>${rows}<circle cx="-3" cy="-6" r="0.9" fill="${GOLD}"/><circle cx="4" cy="2" r="0.9" fill="${GOLD}"/><circle cx="-2" cy="9" r="0.9" fill="${GOLD}"/></g>`
}

const sprigA: Pt = [6, 230]
const sprigC: Pt = [170, 210]
const sprigB: Pt = [352, 232]
const sprigLights = Array.from({ length: 9 }, (_, i) => {
  const [x, y] = quad(sprigA, sprigC, sprigB, 0.08 + i * 0.105)

  return `<circle cx="${Math.round(x)}" cy="${Math.round(y + range(2, 9))}" r="5" fill="${GOLD_SOFT}" opacity="0.22"/><circle cx="${Math.round(x)}" cy="${Math.round(y + range(2, 9))}" r="1.6" fill="${GOLD_SOFT}"/>`
}).join('')

const candles = `<svg x="0" y="62%" width="36%" height="38%" viewBox="0 0 360 240" preserveAspectRatio="xMinYMax meet" overflow="visible">
<ellipse class="x-tw" style="animation-duration:4s" cx="180" cy="234" rx="185" ry="12" fill="#ffcf6e" opacity="0.18"/>
${taper(104, 150, 84, 1)}${taper(172, 116, 98, 2)}${taper(240, 172, 70, 3)}
<path d="M${sprigA[0]} ${sprigA[1]}Q${sprigC[0]} ${sprigC[1]} ${sprigB[0]} ${sprigB[1]}" fill="none" stroke="#3d2c1c" stroke-width="2.6" stroke-linecap="round"/>
${needleSet(sprigA, sprigC, sprigB, 20, 46)}
<g class="x-tw" style="animation-duration:5s">${sprigLights}</g>
${cone(66, 226, -18)}${cone(298, 230, 24)}
</svg>`

// ---- hairline wire of lights across the top ----------------------------------

const wire = Array.from({ length: 13 }, (_, k) => {
  const x0 = k * 240
  const arc = `<path d="M${x0} 3Q${x0 + 120} 50 ${x0 + 240} 3" fill="none" stroke="${GOLD}" stroke-width="1.1" opacity="0.75"/>`
  const dots = Array.from({ length: 9 }, (_, j) => {
    const t = (j + 1) / 10
    const x = x0 + 240 * t
    const y = 6 * ((1 - t) ** 2 + t ** 2) + 100 * (1 - t) * t

    return `<g class="x-tw" style="animation-duration:${n1(3.5 + ((k + j) % 5) * 0.9)}s;animation-delay:-${n1(((k * 2 + j) % 6) * 0.8)}s"><circle cx="${n1(x)}" cy="${n1(y + 3)}" r="7" fill="${GOLD_SOFT}" opacity="0.2"/><circle cx="${n1(x)}" cy="${n1(y + 3)}" r="2" fill="${GOLD_SOFT}"/></g>`
  }).join('')

  return arc + dots + bow(x0, 5, 0.9)
}).join('')

const hangStars = [210, 560, 900, 1240]
  .map((x, i) => {
    const len = 60 + ((i * 37) % 50)
    const R = 15 + (i % 2) * 5

    return `<g class="x-hang" style="transform-origin:${x}px 0px;animation-duration:${n1(4 + i * 0.7)}s"><path d="M${x} 0V${len}" stroke="${GOLD}" stroke-width="1"/><circle cx="${x}" cy="${len + R}" r="${R * 1.9}" fill="url(#bk)"/><path d="${star5(x, len + R + 2, R, R * 0.42)}" fill="${GOLD_SOFT}" stroke="${GOLD}" stroke-width="1.4" stroke-linejoin="round"/></g>`
  })
  .join('')

const topWire = `<svg x="0" y="0" width="100%" height="200" overflow="hidden">${hangStars}${wire}</svg>`

// ---- the scene --------------------------------------------------------------

export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" class="xm">
<style>${CSS}</style>
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="g-skyTop"/><stop offset="0.55" class="g-skyMid"/><stop offset="1" class="g-skyBot"/></linearGradient>
<radialGradient id="bk"><stop offset="0" stop-color="${GOLD_SOFT}" stop-opacity="0.34"/><stop offset="0.7" stop-color="${GOLD}" stop-opacity="0.12"/><stop offset="1" stop-color="${GOLD}" stop-opacity="0"/></radialGradient>
<radialGradient id="bkr"><stop offset="0" stop-color="#e0505f" stop-opacity="0.3"/><stop offset="0.7" stop-color="#b8283a" stop-opacity="0.11"/><stop offset="1" stop-color="#b8283a" stop-opacity="0"/></radialGradient>
<radialGradient id="vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.35"/></radialGradient>
</defs>
<svg width="100%" height="100%" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">
<rect width="${W}" height="${H}" fill="url(#sky)"/>
<g class="dk"><rect width="${W}" height="${H}" fill="url(#vig)"/>${sparkles}</g>
<g class="bk">${bokeh}${bigStar}</g>
<g>${flakes(40, 0.8, 1.4, 50, 70, 0.25, 0.5)}</g>
<path class="f-farPine" d="${forest}"/>
<path class="f-hill" d="M0 900Q380 850 800 892T1600 880V${H}H0Z"/>
<path class="f-hillFront" d="M0 950Q420 915 860 945T1600 935V${H}H0Z"/>
</svg>
${topWire}
${topRight}
${candles}
${tree}
<svg width="100%" height="100%" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">
${flakes(55, 1.2, 2.4, 30, 46, 0.4, 0.8)}
</svg>
</svg>`
