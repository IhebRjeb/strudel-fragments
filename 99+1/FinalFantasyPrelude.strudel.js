setcpm(82)
//////////////////////////////////////
//@title Final Fantasy Prelude @by el.jar
//////////////////////////////////////

// ───────────── MESSAGE (shown on screen, edit freely) ─────────────
// NOTE: use single quotes here. Strudel parses "double-quoted" strings as
// mini-notation patterns, which breaks on text like commas, dots or "·".
const Message = [
  'Hello everybody, it\'s El.jar',
  'What you hear isn\'t music, it\'s just experimentation and feelings',
  'So call it the way you want',
  'Feel · type ctrl+enter · breathe · change · reload'
]

// ───────────── PERFORMANCE SWITCHES (0 = off, 1 = on) ─────────────
const DRUMS_ON = 1      // darbuka / tabla / lofi layer
const KICK_ON  = 0
const HATS_ON  = 1

// ───────────── VISUALS ─────────────
await initHydra({feedStrudel:32})   // s0 = Strudel drawing (pianoroll)

// pixelated text: draw on a tiny canvas, then scale up with smoothing OFF -> chunky pixels
if (window.__msgTimer) clearInterval(window.__msgTimer)
const W = 1280, H_ = 720, PX = 4            // PX = pixel size (bigger = chunkier: 4, 5, 6, 8...)
const cv = document.createElement('canvas')
cv.width = W; cv.height = H_
const ctx = cv.getContext('2d')
const sm = document.createElement('canvas')  // tiny canvas
sm.width = W / PX; sm.height = H_ / PX
const sctx = sm.getContext('2d')
const SHOW = 7000   // ms each message stays
const FONT = 'bold 14px monospace'          // font size on the tiny canvas (x PX on screen)
const wrap = (t, maxW) => {
  const words = t.split(' '), lines = []
  let line = ''
  for (const w of words) {
    const test = line ? line + ' ' + w : w
    if (sctx.measureText(test).width > maxW && line) { lines.push(line); line = w }
    else line = test
  }
  lines.push(line)
  return lines
}
window.__msgTimer = setInterval(() => {
  const now = Date.now()
  const i = Math.floor(now / SHOW) % Message.length
  const p = (now % SHOW) / SHOW                    // 0..1 inside the message
  const a = Math.min(1, Math.min(p, 1 - p) * 6)    // fade in / out
  sctx.fillStyle = '#000'; sctx.fillRect(0, 0, sm.width, sm.height)
  sctx.font = FONT
  sctx.fillStyle = '#fff'
  sctx.textAlign = 'center'
  sctx.textBaseline = 'middle'
  const lines = wrap(Message[i], sm.width * 0.8)
  lines.forEach((l, k) => sctx.fillText(l, sm.width / 2, sm.height / 2 + (k - (lines.length - 1) / 2) * 18))
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H_)
  ctx.imageSmoothingEnabled = false
  ctx.globalAlpha = a
  ctx.drawImage(sm, 0, 0, W, H_)
  ctx.globalAlpha = 1
}, 50)
s1.init({src: cv, dynamic: true})

// background photo (lowest layer)
s2.initImage('https://i.ytimg.com/vi/m8IWnEVM_NQ/hq720.jpg?sqp=-oaymwEnCOgCEMoBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLBLYDxKDsvnkufNYv3tC4H8uO_eGQ')

// hydra visual, keyed with luma so the photo shows through its dark parts
const vis = osc(8, 0.04, 1.1)
  .color(0.6, 0.3, 1)
  .kaleid(5)
  .rotate(() => time * 0.05)
  .modulateScale(noise(2, 0.1), () => H.fft[0] * 0.6)
  .luma(0.35, 0.1)

src(s2)                         // 1. photo (bottom)
  .brightness(-0.15)
  .layer(vis)                   // 2. hydra visual
  .layer(src(s0).luma(0.1))     // 3. Strudel pianoroll
  .layer(src(s1).luma(0.3))     // 4. pixel message (top)
  .out()

// ───────────── MUSIC (original) ─────────────
const c  = n("0 1 2 4".add("<0 7 14 21>"))
const cr = n("7 4 2 1".add("<28 21 14 7>"))

const e = note("<[2,7] [[1,6] <[3,8] [[3,8]@3 [3,8] [4,9]]>] [2,7]@2>").piano().scale("C5:major").slow(4)
const f = note("[5,10]@4 [4,9]@3 [5,10] [6,11]@3 [7,12] [8,13]@4").transpose(-5).slow(16).piano().scale("C5:major")
const g = note("[11,16]@3 [10,15]@2 [[9,14] [8,13]] [7,12]@2 ~ [5,10] [6,11] [7,12] [8,13] [11,16]@2 [[10,15] [9,14]] [8,13]@8")
               .transpose(-5).slow(16).piano().scale("C5:minor")

// melody
$: stack(arrange(
  [64,silence], [32,e], [16,f], [16,g], [32,e], [16,f], [16,g],
)).gain(1)
  .pianoroll({labels:1})

// arpeggio / bass
$: stack(arrange(
  [4,c.scale("C3:major")],  [4,cr.scale("C2:major")],
  [4,c.scale("A2:minor")],  [4,cr.scale("A1:minor")],

  [4,c.scale("C3:major")],  [4,cr.scale("C2:major")],
  [4,c.scale("A2:minor")],  [4,cr.scale("A1:minor")],

  [4,c.scale("C2:major")],  [4,cr.scale("F1:major")],
  [4,c.scale("G2:major")],  [4,cr.scale("G1:major")],

  [4,c.scale("Ab2:major")], [4,cr.scale("Ab1:major")],
  [4,c.scale("Bb2:major")], [4,cr.scale("Bb1:major")]
).room(sine.slow(2)).pan(sine.range(.4, .8).slow(2))
).gain(1).lpf(slider(119.8,100,10000)).dist(1).lpenv("<4 2 1 0 -1 -2 -4>/4")


// ───────────── DRUMS ─────────────
// Maqsum (darbuka): dum tek _ tek dum _ tek _  -> over 2 cycles
// dum = low hit, tek = high hit, ka = soft ghost note
// (use _$: instead of $: in front of any line to mute it live)

// darbuka "dum"
$: s("bd:1 ~ ~ ~ bd:1 ~ ~ ~").slow(2)
  .lpf(900).gain(.7).room(.2).mask(DRUMS_ON)

// darbuka "tek" + tabla
$: s("~ tabla ~ tabla ~ ~ tabla ~").slow(2)
  .n("<0 3 5 7>").speed("<1 1.2 .9 1>")
  .gain(.5).room(.25).delay(.2).delayfeedback(.3)
  .mask(DRUMS_ON)

// ghost notes / fills (rarely)
$: s("~ ~ rim ~ ~ rim ~ rim").slow(2)
  .gain(.25).pan(sine.range(.3,.7).slow(3)).rarely(x=>x.ply(2))
  .mask(DRUMS_ON)

// lofi kick (the original one, softer)
$: s("bd:1 ~ ~ ~").gain(.5).lpf(1200)
  .mask(DRUMS_ON * KICK_ON)

// lofi swung hats + vinyl-ish crunch
$: s("hh*8").swingBy(1/3, 4).gain(.15)
  .hpf(6000).crush(10).degradeBy(.2).pan(rand)
  .mask(DRUMS_ON * HATS_ON)